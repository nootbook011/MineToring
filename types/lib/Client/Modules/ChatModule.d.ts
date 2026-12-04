export class ChatModule extends BaseModule {
    get protocol(): import("../../BedrockProtocolIO.js").BedrockProtocolIO;
    set historySize(v: number);
    get historySize(): number;
    /**
     * Server chat history from new to old messages, configured in `bot.options.chatHistorySize`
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
     * @see https://wiki.bedrock.dev/text/rawtext
     * @param {Record<string, any>} rawObject
     * @returns {string|false}
     */
    parseRaw(rawObject: Record<string, any>): string | false;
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
    /**
     * Sends a message or command from bot. Operator rights may be required to use commands.
     * @param {string} text
     */
    chat(text: string): void;
    #private;
}
import { BaseModule } from '#lib/Client/Modules/BaseModule';
//# sourceMappingURL=ChatModule.d.ts.map