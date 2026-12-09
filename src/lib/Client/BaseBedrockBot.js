import { BedrockSession, CustomPClient } from './CustomPClient.js'
import { ping } from 'bedrock-protocol'
import { Versions as pVersions } from 'bedrock-protocol/src/options.js';

import { EventEmitter } from 'node:events'
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import { BedrockRegistry } from '#World/BedrockRegistry';
import { Logger } from '#extra/Logger'
import baseOptions from "./Options.js";
import { ClosedError, PluginError } from '#extra/errors';
import { recurseUpdate, reverseObject } from '#extra/extraFunctions';
import { PacketController } from './Modules/PacketController.js';

/**
 * All the statuses of the bot, where the names are the keys and the status indexes are the values.
 * @enum {number}
 */
export const statusList = Object.freeze({
    Disconnected: 0,
    Connecting: 1,
    Connect: 2,
    Spawned: 3,
})

/**
 * All the statuses of the bot, where the names are indexes of statuses and the keys are string names.
 * @enum {string}
 */
export const statusListById = Object.freeze(reverseObject(statusList))

/**
 * Main class for bots.
 * 
 * Implements a headless client that connects to the target Minecraft Bedrock Edition server
 * and allows you to send and receive game protocol packets to interact with the server.
 * 
 * - It has a built-in status machine.
 * - Saves the offline session of the bot for the server.
 * - Allows you to reconnect to the server without recreating the class.
 * - Uses a custom low-level `Client` class from the `bedrock-protocol` library
 */
export class BaseBedrockBot extends BedrockPlugins {
    static statusList = statusList
    #inited = false
    get isInit() { return this.#inited }

    /**
     * Low-level `bedrock-protocol` client, it is not recommended to change anything if you do not know what it does.
     * @type {CustomPClient} 
     */
    client
    /** @type {import("#World/BedrockRegistry").BedrockRegistryInstance}  */
    registry

    /** @type {BedrockSession} */
    session

    status = statusList.Disconnected
    #resolves = [[], [], [], []]
    #rejects = [[], [], [], []]

    /** Version of the target server, only those versions that have their own protocol version. */
    version
    options = structuredClone(baseOptions)
    updateOptions(optionsInput) { recurseUpdate(this.options, optionsInput) }
    events = new EventEmitter()
    packets = new PacketController(this)

    /** Custom fields of the client's login packet, is not recommended to be changed if you do not know what it does. */
    customLoginPacket = {}

    get username() { return this.options.username }

    // ----- Init Bot -----
    /**
     * @template T
     * @typedef {T extends Record<string, any> ? { [P in keyof T]?: DeepPartial<T[P]> } : T} DeepPartial
     */
    /**
     * Initializes the bot with the provided options and plugins. This method sets up the bot's version, initializes plugins, and prepares the client for connection.
     * @param {DeepPartial<typeof baseOptions>} options - Configuration options for the bot.
     * @param {Array} plugins - Array with custom plugins
     */
    async init(options = {}, plugins = []) {
        if (this.#inited) return this.log("warn", `Method .init can be called once, Calling this method again may lead to errors.`)

        this.updateOptions(options)
        await this.#syncVersion()

        try {
            this.registry = new BedrockRegistry(this.version)
        } catch (e) {
            this.log('error', `Unexpected error during dependencies initialization: ${e}, try to use another version.`)
            throw e
        }

        try {
            this.loadPlugins(plugins)
        } catch (e) {
            this.log('error', `Unexpected error during plugins initialization: ${e}.`)
            throw e
        }

        this.session = new BedrockSession(options?.session)
        this.#createNewClient()
        this.#inited = true
    }

    async #syncVersion() {
        let serverVersion = this.options?.version
        if (!serverVersion || typeof serverVersion !== 'string' || !pVersions[serverVersion]) {
            if (serverVersion) this.log('protocol', `Unsuported version by bedrock-protocol: ${serverVersion}, automatically replaced`, 2)

            try {
                const pingData = await this.ping()
                if (!pingData) throw new Error()
                if (pVersions[pingData.version]) this.version = pingData.version
                else this.version = Object.keys(pVersions).find(key => pVersions[key] === Number(pingData.protocol))
                if (this.version === undefined) throw new Error()
            } catch (e) {
                this.log('client', `Bot couldn't detect the server version automatically, try explicitly specifying the version in the options.`, 3)
                throw new Error('Server version is not defined.')
            }

            this.options.version = this.version
            this.log('client', `Version detected: ${this.version}`, 1)
            return
        }

        this.version = serverVersion
    }

    // ----- Client -----
    createAndInitNewClient() {
        this.#createNewClient()
        this.#initClient()
    }
    #createNewClient() {
        if (this.status >= statusList.Connecting) {
            this.log('client', `Attempt to create a new client during an active connection! This can lead to errors!`, 2)
            return
        }

        const { host, port, version, offline, username, clientConnectTimeout: connectTimeout } = this.options
        this.client = new CustomPClient({
            host, port, version, offline, username, connectTimeout,
            skinData: this.customLoginPacket,
            followPort: true,
            delayedInit: true,
            conLog: false,
            autoInitPlayer: false
        },
            this.session
        )
        this.log('client', `Create new client on session pfid: ${this.session?.pfid || this.client.session?.pfid}`, 0)
        this.events.emit('newClient', this.client)
    }
    #initClient() {
        if (this.client.isInit) {
            this.log('client', `Client has already been initialized!`, 2)
            return
        }

        try {
            this.#statusWorker()
        } catch (e) {
            this.log('error', `Unexpected error when starting statusWorker: ${e.message}`)
            throw e
        }

        try {
            this.client.init()
        } catch (e) {
            this.log('error', `Unexpected error during client initialization: ${e.message}, please check your options correctly!`)
            throw e
        }
    }

    // ----- Main Bot -----
    #statusPromiseAction(key, resolve = true, payload = undefined) {
        const queue = this.#resolves[key]
        const errorQueue = this.#rejects[key]
        if (!queue || !errorQueue) return

        while (queue.length > 0) {
            const res = queue.shift()
            const rej = errorQueue.shift()
            if (resolve) res(payload)
            else rej(payload)
        }
    }
    #changeStatus(s) {
        if (this.status == s) return
        this.status = s
        this.#statusPromiseAction(s)
        this.log("client", `Status changed: ${statusListById[s]}(${s})`, 0)
        this.events.emit(`status`, this.status)
    }
    #statusWorker() {
        const Client = this.client

        Client.on("join", () => {
            if (this.status == statusList.Spawned) return
            this.#changeStatus(statusList.Connect)
        })
        Client.on("spawn", () => {
            if (this.status < statusList.Connect) Client.emit('join')
            this.#changeStatus(statusList.Spawned)
        })
        Client.on("close", () => {
            if (this.status !== statusList.Disconnected) this.disconnect()

            for (let i = statusList.Connecting; i <= statusList.Spawned; i++) {
                this.#statusPromiseAction(i, false, new ClosedError())
            }
        })
    }

    /**
     * Logs a message with the specified type and log level. The log is created using the Logger plugin, printed to the console, and written to a file if configured.
     * @param {string} type - The type of the log message (e.g., 'debug', 'warn', 'error').
     * @param {string} message - The message to log.
     * @param {number} logLevel - The log level (default is -1).
     * - 0 - debug.
     * - 1 - info.
     * - 2 - warn.
     * - 3 - error.
     */
    log(type, message, logLevel = -1) {
        const logger = this.getOrLoadPlugin(new Logger(this.options.logging.level))

        logger.createLog(type, message, logLevel)
        logger.print()
        logger.write()
    }

    #waitUntilBuilder(key) {
        return new Promise((resolve, reject) => {
            this.#resolves[key].push(resolve)
            this.#rejects[key].push(reject)
        })
    }

    async waitUntilDisconnect() {
        if (this.status == statusList.Disconnected) return Promise.resolve()
        return this.#waitUntilBuilder(statusList.Disconnected)
    }
    async waitUntilConnecting() {
        if (this.status >= statusList.Connecting) return Promise.resolve()
        return this.#waitUntilBuilder(statusList.Connecting)
    }
    async waitUntilConnect() {
        if (this.status >= statusList.Connect) return Promise.resolve()
        return this.#waitUntilBuilder(statusList.Connect)
    }
    async waitUntilSpawn() {
        if (this.status == statusList.Spawned) return Promise.resolve()
        return this.#waitUntilBuilder(statusList.Spawned)
    }

    /**
     * Connect client to target server
     */
    async connect() {
        if (this.status >= statusList.Connecting) {
            this.log('client', `Bot is already connecting to the server, second connecting will lead to errors!`, 2)
            return
        }

        const client = this.client
        if (!client.isInit) this.#initClient()
        this.log('client', `Bot connecting to target server..`, 1)

        if (this.options.pingBeforeConnect) {
            try {
                await this.ping()
            } catch (e) {
                this.log(`error`, `Server did not respond to ping request from bot, please check correct host and port of target server.`)
                throw e
            }
        }

        this.#changeStatus(statusList.Connecting)
        client.connect()
    }

    /**
     * Disconnect client from target server
     */
    disconnect() {
        if (this.status == statusList.Disconnected) {
            this.log('client', `Bot is already disconnected.`, 2)
            return
        }

        this.log('client', `Bot disconnecting from target server..`, 1)
        this.#changeStatus(statusList.Disconnected)

        this.client.close()
        this.client.removeAllListeners()
        this.#createNewClient()
    }

    /**
     * Pings the target server to check if it's online and to retrieve its information, like motd, version or players online.
     * @returns {Promise<import("bedrock-protocol").ServerAdvertisement>}
     */
    async ping() {
        const { host, port } = this.options

        if (this.status == statusList.Disconnected) return ping({ host, port })
        else return this.client.ping()
    }
}