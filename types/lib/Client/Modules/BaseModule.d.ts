export class BaseModule {
    /** Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins` */
    static name: string;
    constructor(bot: any);
    /** @type {import("#lib/Client/BedrockBot").BedrockBot} */
    bot: import("#lib/Client/BedrockBot").BedrockBot;
}
export { BaseModule as BasePlugin };
//# sourceMappingURL=BaseModule.d.ts.map