import { Bot } from "minetoring"

const bot = new Bot()
await bot.init({
    host: '127.0.0.1',
    port: 19132,
    username: 'Player'
})

bot.events.on('chat', async (data) => {
    const { type, from, text } = data
    if (from?.username == bot.username) return
    const message = `${type}:${from ? ` <${from.username}>` : ""} ${text}`
    bot.chat.send(message)
    bot.log('chat', message, 1)
})