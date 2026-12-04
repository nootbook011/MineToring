import { sleep } from "#extra/extraFunctions"
import { ClosedError } from "#extra/errors"
import { BasePlugin } from "#lib/Client/Modules/BaseModule"
import { getClampedRandom, getRandom } from "#extra/random"
import { statusList } from "#Client/BaseBedrockBot"

import { SubChunkHandler } from "./Handlers/subchunk.js"
import { BlobsHandler } from "./Handlers/blobs.js"
import { loadPacketHandlers } from "./Protocol/handlers.js"
import { loadPacketBuilders } from "./Protocol/builders.js"

export class ClientPacketSession extends BasePlugin {
    static name = 'clientSession'
    get client() { return this.bot.client }

    injector(bot) {
        const ignoreProtocolErrors = () => {
            if (bot.options.ignoreProtocolErrors) {
                bot.client.on('error', (e) => {
                    this.bot.log('error', `Bedrock-Protocol code error: ${e}, skipped.`)
                })
            }
        }

        bot.events.on('status', async (status) => {
            if (status != statusList.Connect) return
            try {
                await this.startPacketSession()
            } catch (e) {
                if (e instanceof ClosedError) return this.bot.log(`client`, `Bot spawning process stopped, disconnected.`, 2)
                throw e
            }

        })

        bot.events.on('newClient', ignoreProtocolErrors)
        ignoreProtocolErrors()
    }

    async startPacketSession() {
        const client = this.bot.client
        client.on('kick', (p) => {
            const { hide_disconnect_reason, reason, message } = p

            const kickMessage = hide_disconnect_reason ? 
            undefined : 
            this.bot.chat?.translateText?.(message) || message || 'No message'
            this.bot.log(`server`, 
    `Server requested ${hide_disconnect_reason ? 'silent disconnect' : `disconnect by reason ${reason}`}: ${kickMessage}`
            , 1)
        })
        client.on('packet_violation_warning', (p) => {
            this.bot.log('protocol', `Protocol error: ${JSON.stringify(p, (_, v) => typeof v == "bigint" ? v.toString() + 'n' : v, 2)}`, 3)
        })

        loadPacketHandlers(this.bot.protocol, this.bot)
        loadPacketBuilders(this.bot.protocol, this.bot)

        // Phase 1: connecting
        await this.startConnecting()

        // Phase 2: loading, server is now sending game packets.
        await this.startSpawning()
    }

    startConnecting() {
        const client = this.bot.client
        const settings = this.bot.options.settings

        return new Promise((res, rej) => {
            client.once('resource_packs_info', (_) => {
                client.write('client_cache_status', { enabled: settings.cache ?? true })

                client.once('resource_pack_stack', (p) => {
                    client.write('resource_pack_client_response', {
                        response_status: 'completed',
                        resourcepackids: []
                    })
                    res()
                })
                client.write('resource_pack_client_response', {
                    response_status: 'have_all_packs',
                    resourcepackids: []
                })
            })
        })
    }

    async startSpawning() {
        const bot = this.bot
        const client = bot.client
        const settings = bot.options.settings
        const subchunks = bot.loadPlugin(SubChunkHandler, undefined, true)
        if (!settings.cache) bot.unloadPlugin(BlobsHandler)
        const blobs = settings.cache ? bot.loadPlugin(BlobsHandler, undefined, true) : false

        subchunks.startCollectChunks()
        blobs?.startCollectChunks?.()

        // The bedrock client waits for some time after the first connection phase.
        await sleep(getClampedRandom(700, 500, 1500, 0.3))

        client.queue('request_chunk_radius', {
            chunk_radius: settings.viewDistance ?? 5,
            max_radius: 28 // TODO: count max_radius dynamically, remove hardcode
        })

        // For some reason, sometimes this packet sent to the server,
        // sometimes is not. It can be removed in the future.
        client.queue('set_player_game_type', {
            gamemode: "fallback"
        })
        client.queue('serverbound_loading_screen', { type: 1 })

        const serverReadyPromise = new Promise((resolve, reject) => {
            const handler = (statusPacket) => {
                if (statusPacket.status === 'player_spawn') resolve()
                else client.once('play_status', handler)
            }

            client.once('play_status', handler)
        })

        await serverReadyPromise
        this.bot.client.emit('server_ready')
        this.bot.log('client', `First initializing complete. Starting loading phase..`, 1)

        subchunks.startRequestSubChunks()
        blobs?.startRequestBlobs?.()

        await this.#loadFirstChunks()

        this.client.emit('spawn')
        this.bot.log('client', 'Loading phase complete. Initializing game...', 1)
    }

    async #loadFirstChunks() {
        const options = this.bot.options
        const botDimension = this.bot.world.getDimension(this.bot.player.dimension)
        const totalNeeded = Math.pow((options.settings.viewDistance * 2) + 1, 2)
        let loadedChunks = 0

        await new Promise((res, rej) => {
            const startLoading = new Date()
            let lastPercent = 0
            let lastChunkTimeStamp = new Date().getTime() + 3800
            let isInitialized = false

            const isPlayerInit = () => {
                const { x, y, z } = this.bot.player.position
                return !!botDimension.getChunk(x >> 4, z >> 4)?.getSubChunk?.(y >> 4)
            }

            const finish = (resolve = true, payload = undefined) => {
                clearInterval(loadInterval)
                clearTimeout(loadTimeout)
                botDimension.events.off('chunkLoaded', counter)
                if (resolve) res(payload)
                else rej(payload)
            }
            const counter = () => {
                loadedChunks++
                lastChunkTimeStamp = new Date().getTime()
            }
            botDimension.events.on('chunkLoaded', counter)

            const loadingProgress = () => {
                const loadPercent = Math.round((loadedChunks / totalNeeded) * 100)
                if (loadPercent != lastPercent) {
                    this.bot.log('world', `load ${loadPercent}% | ${loadedChunks}/${totalNeeded}`, 0)
                    lastPercent = loadPercent
                }

                if (!isInitialized && isPlayerInit()) {
                    this.bot.packets.write('serverbound_loading_screen', { type: 2 })
                    this.bot.packets.write('set_local_player_as_initialized', {
                        runtime_entity_id: this.bot.player.runtimeId
                    })
                    isInitialized = true
                    this.bot.log("debug", `Local Player Initialized in ${new Date().getTime() - startLoading}ms after loading start.`)
                }

                if (
                    isInitialized && loadPercent >= 99 || new Date().getTime() - lastChunkTimeStamp >= 1200
                ) return finish(true, loadedChunks)
            }

            const loadInterval = setInterval(loadingProgress, 100)
            const loadTimeout = setTimeout(() => {
                this.bot.log('client', 'Loading phase took too long, disconnecting from the server by timeout..', 3)
                finish(false, new ClosedError('Loading phase timeout'))
            }, options.loadingTimeout ?? 180000)
        })

        this.bot.log('world', `All ${loadedChunks} chunks loaded!`, 1)
    }
}