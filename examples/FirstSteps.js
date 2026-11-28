import { Bot, sleep } from "minetoring"

const bot = new Bot()
await bot.init({
    username: 'Steve',
})
await bot.connect()

// Necessary to ensure that client is loaded at the time of sending packets
await bot.waitUntilSpawn()

bot.actions.chat('Hello World!')
await sleep(500)

bot.disconnect()