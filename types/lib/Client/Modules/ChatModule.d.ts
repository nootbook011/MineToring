import { BaseModule } from '#lib/Client/Modules/BaseModule';
export declare class ChatModule extends BaseModule {
    #private;
    static name: string;
    get protocol(): import("../../BedrockProtocolIO.js").BedrockProtocolIO;
    get historySize(): number;
    set historySize(v: number);
    /**
     * The server's chat history, configured in `bot.options.chatHistorySize`
     * @type {{type: string, from: string|undefined, text: string}[]|undefined}
     */
    history: {
        type: string;
        from: string | undefined;
        text: string;
    }[] | undefined;
    /**
     * Translates the translateId string into readable text with params.
     * - `multiplayer.player.joined` > `%s joined the game`
     * @param {string} text
     * @param {string[]} params
     * @returns {string}
     */
    translateText(text: string, params?: string[]): string;
    /**
     * Processes the client's json rawtext.
     * - See: https://wiki.bedrock.dev/text/rawtext
     * @param {object} rawObject
     * @returns {string|false}
     */
    parseRaw(rawObject: object): string | false;
    injector(bot: any): void;
    /**
     * Sends a message or command from bot. Operator rights may be required to use commands.
     * @param {string} text
     */
    send(text: string): void;
    /**
     * Sends a simple `/w` command with arguments to whisper something to the player.  Remember that the operator and the server can see the whispering.
     * @param {string} text
     * @param {import("#World/Entities/BedrockPlayer").BedrockPlayer} target
     */
    whisper(text: string, target: import("#World/Entities/BedrockPlayer").BedrockPlayer): void;
}
//# sourceMappingURL=ChatModule.d.ts.map