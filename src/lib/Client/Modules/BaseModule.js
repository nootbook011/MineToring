export class BaseModule {
    /** Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins` */
    static name = "BaseModule"

    /** @type {import("#lib/Client/BedrockBot").BedrockBot} */
    bot

    constructor(bot) {
        this.bot = bot
    }
}

export { BaseModule as BasePlugin }