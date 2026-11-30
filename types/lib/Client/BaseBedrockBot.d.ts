import { BedrockSession, CustomPClient } from './CustomPClient.js';
import { EventEmitter } from 'node:events';
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import baseOptions from "./Options.js";
import { PacketController } from './Modules/PacketController.js';
export declare const statusList: Readonly<{
    reverse: Readonly<{
        0: "Disconnected";
        1: "Connecting";
        2: "Connect";
        3: "Spawned";
    }>;
    Disconnected: 0;
    Connecting: 1;
    Connect: 2;
    Spawned: 3;
}>;
export type DeepPartial<T> = T extends object ? {
    [P in keyof T]?: DeepPartial<T[P]>;
} : T;
export declare class BaseBedrockBot extends BedrockPlugins {
    #private;
    static statusList: Readonly<{
        reverse: Readonly<{
            0: "Disconnected";
            1: "Connecting";
            2: "Connect";
            3: "Spawned";
        }>;
        Disconnected: 0;
        Connecting: 1;
        Connect: 2;
        Spawned: 3;
    }>;
    get isInit(): boolean;
    /** @type {CustomPClient} */
    client: CustomPClient;
    /** @type {import("#World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#World/BedrockRegistry").BedrockRegistryInstance;
    /** @type {BedrockSession} */
    session: BedrockSession;
    status: 0;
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
            armSize: 'wide' | 'slim';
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
    customLoginPacket: {};
    get username(): string;
    /**
     * @template T
     * @typedef {T extends object ? { [P in keyof T]?: DeepPartial<T[P]> } : T} DeepPartial
     */
    /**
     * Initializes the bot with the provided options and plugins. This method sets up the bot's version, initializes plugins, and prepares the client for connection.
     * @param {DeepPartial<typeof baseOptions>} options - Configuration options for the bot.
     * @param {Array} plugins - Array with custom plugins
     */
    init(options?: DeepPartial<typeof baseOptions>, plugins?: any[]): Promise<void>;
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
}
//# sourceMappingURL=BaseBedrockBot.d.ts.map