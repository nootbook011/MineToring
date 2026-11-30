/**
 * Object with basic bot options that contains all known options fields for the bot and built-in plugins.
 */
declare const _default: {
    offline: boolean;
    version: string;
    host: string;
    port: number;
    /** bots username on the server */
    username: string;
    /** all packets, all logs and other bot cache saved here */
    botDir: string;
    /**
     * Plugin: `SkinManager`
     * - Allows you to customize the skin from the settings.
     * - if one of the skin files is large, it is recommended to use `async bot.skin.loadSkin` method to avoid problems with asynchronous loading.
     */
    skin: {
        /** the name of one of the official Minecraft characters to load his skin (for example, Alex, Steve, etc.) */
        officialSkinName: string;
        skinPath: string;
        capePath: string;
        /** @type {'wide'|'slim'} */
        armSize: 'wide' | 'slim';
    };
    /**
     * Plugin: `PhysicsModule`
     * - If true, the bot will emulate the physics of Minecraft bedrock.
     */
    physics: boolean;
    settings: {
        viewDistance: number;
        cache: boolean;
    };
    /**
     * Plugin: `ChatModule`
     * - The number of maximum cached chat messages in the game.
     * - When overflowing, the oldest message is deleted from the array.
     * - If 0, caching will be disabled.
     */
    chatHistorySize: number;
    session: {
        uuid: string;
        pfid: string;
        xuid: string;
        ssignid: string;
    };
    pingBeforeConnect: boolean;
    /** time in ms, how long will the bot wait for a response from the server to connect */
    clientConnectTimeout: number;
    /** time in ms after how long from the start of loading phase, the bot will exit automatically if the loading is still not completed */
    loadingTimeout: number;
    /** delay between requesting data from server is reduced, which speeds up loading, but can cause problems if the server uses anti-bots plugins or proxy. */
    fastLoading: boolean;
    /** Ignore all bedrock-protocol lib errors. */
    ignoreProtocolErrors: boolean;
    logging: {
        /** 0 - full logging, 1 - info, 2 - warns, 3 - errors, 4 - disabled */
        level: number;
        /** if true, logging to bot Directory */
        logToFile: boolean;
    };
};
export default _default;
//# sourceMappingURL=Options.d.ts.map