import { BaseModule } from '#lib/Client/Modules/BaseModule'
import { statusList } from '../BaseBedrockBot.js'

export class ChatModule extends BaseModule {
    static name = 'chat'
    get protocol() { return this.bot.protocol }
    get historySize() { return this.bot.options.chatHistorySize ?? 50 }
    set historySize(v) { this.bot.options.chatHistorySize = v }
    /**
     * Server chat history from new to old messages, configured in `bot.options.chatHistorySize`
     * @type {{type: string, from: string|undefined, text: string}[]|undefined}
     */
    history = undefined
    #pushChatMessage(type, senderName, text) {
        const size = this.historySize
        if (!size) return
        if (this.history?.length >= size) this.history.pop()

        this.history ??= []
        this.history.unshift({
            type,
            from: senderName,
            text,
        })
    }

    /**
     * Translates the translateId string into readable text with params.
     * - `multiplayer.player.joined` > `%s joined the game`
     * @param {string} text 
     * @param {string[]} params 
     * @returns {string}
     */
    translateText(text, params = []) {
        const languageData = this.bot.registry.language
        const startOfTranslateId = text.indexOf('%')
        let translateId = text
        if (startOfTranslateId != -1) {
            const restString = text.slice(startOfTranslateId + 1)
            const spaceIndex = restString.indexOf(' ')
            translateId = spaceIndex == -1 ? restString : restString.slice(0, spaceIndex)
        }
        const translatedMessage = languageData[translateId]
        if (!translatedMessage) return translateId
        let counter = 0

        const parsedMessage = translatedMessage.replace(
            /%\d*\$?[a-zA-Z]/g,
            (match) => {
                let value = params[counter++]
                if (value?.startsWith('%')) value = languageData[value.slice(1)]
                return value !== undefined ? value : match
            }
        )

        return startOfTranslateId == -1 ? parsedMessage : text.replace(`%${translateId}`, parsedMessage)
    }

    /**
     * Processes the client's json rawtext.
     * @see https://wiki.bedrock.dev/text/rawtext
     * @param {Record<string, any>} rawObject 
     * @returns {string|false}
     */
    parseRaw(rawObject) {
        const { rawtext } = rawObject
        if (!rawtext) return false

        let result = ""
        for (const rawBlock of rawtext) {
            // We do not parse `selector` and `score` because the server processes them itself
            // and gives the client ready-made values in `text`,
            // in the raw is only `translate`.
            const { text, translate, with: withParam } = rawBlock

            if (text) result += text
            if (translate) {
                if (withParam?.rawtext !== undefined && withParam?.rawtext !== null) {
                    const params = withParam.rawtext.map((param) => param.text)
                    result += this.translateText(translate, params)
                }
                else result += this.translateText(translate)
            }
        }

        return result
    }

    injector(bot) {
        bot.chat = this
        bot.events.on('status', async (status) => {
            if (status !== statusList.Connect) return
            this.#actionsEmitter()
        })
    }

    #actionsEmitter() {
        const bot = this.bot
        const bindAction = (name, callback) => bot.packets.on(name, callback)
        const emitAction = (name, data) => bot.events.emit(name, data)

        bindAction('text', (p) => {
            const { needs_translation, type, source_name, parameters } = p
            let message = p.message ?? ""
            switch (type) {
                case "translation":
                case "chat": {
                    if (needs_translation) message = this.translateText(p.message, parameters)
                    break
                }

                case "json_whisper":
                case "json": {
                    message = this.parseRaw(JSON.parse(p.message))
                    break
                }
            }

            emitAction('chat', {
                type: type,
                from: bot.playerList.getByUsername(source_name),
                text: message || p.message,
                rawText: p.message
            })
            this.#pushChatMessage(type, source_name, message)
        })

        bindAction('command_output', (p) => {
            const { origin, output } = p

            const result = output?.map?.((value) => ({
                success: value.success,
                message: this.translateText(value.message_id, value.parameters ?? []),
                rawMessage: value.message_id,
            })) ?? []

            emitAction('command_result', {
                from: origin?.type,
                output: result,
            })
        })
    }

    /**
     * Sends a message or command from bot. Operator rights may be required to use commands.
     * @param {string} text 
     */
    send(text) {
        if (text.startsWith('/')) this.protocol.send("command_request", { text })
        else this.protocol.send("text", { text })
    }

    /**
     * Sends a simple `/w` command with arguments to whisper something to the player.  Remember that the operator and the server can see the whispering.
     * @param {string} text 
     * @param {import("#World/Entities/BedrockPlayer").BedrockPlayer} target 
     */
    whisper(text, target) {
        this.send(`/w ${target.username} ${text}`)
    }

    /** @type {ChatModule["send"]} */
    chat(text) { return this.send(text) }
}