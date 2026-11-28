/**
 * Object with basic bot options that contains all known options fields for the bot and built-in plugins.
 */
export default {
//  -- Server --
    offline: true,
    version: "",
    host: "127.0.0.1",
    port: 19132,

//  -- Client -- 
    /** bots username on the server */
    username: "player",
    /** all packets, all logs and other bot cache saved here */
    botDir: null,
    skin: {
        /** the name of one of the official Minecraft characters to load his skin (for example, Alex, Steve, etc.) */
        officialSkinName: '',
        skinPath: '',
        capePath: '',
        armSize: 'wide',
    },
    /** If true, the bot will emulate the physics of Minecraft bedrock. */
    physics: false,
    settings: {
        viewDistance: 5,
        cache: true,
    },

//  -- Network --
    session: {
        uuid: "",
        pfid: "",
        xuid: "",
        ssignid: "",
    },
    pingBeforeConnect: true,
    /** time in ms, how long will the bot wait for a response from the server to connect */
    clientConnectTimeout: 9000,
    /** time in ms after how long from the start of loading phase, the bot will exit automatically if the loading is still not completed */
    loadingTimeout: 180000,
    /** delay between requesting data from server is reduced, which speeds up loading, but can cause problems if the server uses anti-bots plugins or proxy. */
    fastLoading: false,
    /** Ignore all bedrock-protocol lib errors. */
    ignoreProtocolErrors: true,
    logging: {
        /** 0 - full logging, 1 - info, 2 - warns, 3 - errors, 4 - disabled */
        level: 1,
        /** if true, logging to bot Directory */
        logToFile: false,
    }
}