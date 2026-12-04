/**
 * All the statuses of the bot, where the names are the keys and the status indexes are the values.
 */
export type statusList = number;
/**
 * All the statuses of the bot, where the names are the keys and the status indexes are the values.
 * @enum {number}
 */
export const statusList: Readonly<{
    Disconnected: 0;
    Connecting: 1;
    Connect: 2;
    Spawned: 3;
}>;
/**
 * All the statuses of the bot, where the names are indexes of statuses and the keys are string names.
 */
export type statusListById = string;
/**
 * All the statuses of the bot, where the names are indexes of statuses and the keys are string names.
 * @enum {string}
 */
export const statusListById: Readonly<{
    readonly 0: "Disconnected";
    readonly 1: "Connecting";
    readonly 2: "Connect";
    readonly 3: "Spawned";
}>;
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
    static statusList: Readonly<{
        Disconnected: 0;
        Connecting: 1;
        Connect: 2;
        Spawned: 3;
    }>;
    get isInit(): boolean;
    /**
     * Low-level `bedrock-protocol` client, it is not recommended to change anything if you do not know what it does.
     * @type {CustomPClient}
     */
    client: CustomPClient;
    /** @type {import("#World/BedrockRegistry").BedrockRegistryInstance}  */
    registry: import("#World/BedrockRegistry").BedrockRegistryInstance;
    /** @type {BedrockSession} */
    session: BedrockSession;
    status: 0;
    /** Version of the target server, only those versions that have their own protocol version. */
    version: any;
    options: {
        offline: boolean;
        version: string;
        host: string;
        port: number;
        username: string;
        botDir: string;
        skin: {
            officialSkinName: string;
            skinPath: string;
            capePath: string;
            armSize: "wide" | "slim";
        };
        physics: boolean;
        settings: {
            viewDistance: number;
            cache: boolean;
        };
        chatHistorySize: number;
        session: {
            uuid: string;
            pfid: string;
            xuid: string;
            ssignid: string;
        };
        pingBeforeConnect: boolean;
        clientConnectTimeout: number;
        loadingTimeout: number;
        fastLoading: boolean;
        ignoreProtocolErrors: boolean;
        logging: {
            level: number;
            logToFile: boolean;
        };
    };
    updateOptions(optionsInput: any): void;
    events: EventEmitter<any>;
    packets: PacketController;
    /** Custom fields of the client's login packet, is not recommended to be changed if you do not know what it does. */
    customLoginPacket: {};
    get username(): string;
    /**
     * @template T
     * @typedef {T extends Record<string, any> ? { [P in keyof T]?: DeepPartial<T[P]> } : T} DeepPartial
     */
    /**
     * Initializes the bot with the provided options and plugins. This method sets up the bot's version, initializes plugins, and prepares the client for connection.
     * @param {DeepPartial<typeof baseOptions>} options - Configuration options for the bot.
     * @param {Array} plugins - Array with custom plugins
     */
    init(options?: {
        offline?: boolean;
        version?: string;
        host?: string;
        port?: number;
        username?: string;
        botDir?: string;
        skin?: {
            officialSkinName?: string;
            skinPath?: string;
            capePath?: string;
            armSize?: "wide" | "slim";
        };
        physics?: boolean;
        settings?: {
            viewDistance?: number;
            cache?: boolean;
        };
        chatHistorySize?: number;
        session?: {
            uuid?: string;
            pfid?: string;
            xuid?: string;
            ssignid?: string;
        };
        pingBeforeConnect?: boolean;
        clientConnectTimeout?: number;
        loadingTimeout?: number;
        fastLoading?: boolean;
        ignoreProtocolErrors?: boolean;
        logging?: {
            level?: number;
            logToFile?: boolean;
        };
    }, plugins?: any[]): Promise<void>;
    createAndInitNewClient(): void;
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
    log(type: string, message: string, logLevel?: number): void;
    waitUntilDisconnect(): Promise<any>;
    waitUntilConnecting(): Promise<any>;
    waitUntilConnect(): Promise<any>;
    waitUntilSpawn(): Promise<any>;
    /**
     * Connect client to target server
     */
    connect(): Promise<void>;
    /**
     * Disconnect client from target server
     */
    disconnect(): void;
    /**
     * Pings the target server to check if it's online and to retrieve its information, like motd, version or players online.
     * @returns {Promise<import("bedrock-protocol").ServerAdvertisement>}
     */
    ping(): Promise<import("bedrock-protocol").ServerAdvertisement>;
    #private;
}
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import { CustomPClient } from './CustomPClient.js';
import { BedrockSession } from './CustomPClient.js';
import { EventEmitter } from 'node:events';
import { PacketController } from './Modules/PacketController.js';
//# sourceMappingURL=BaseBedrockBot.d.ts.map