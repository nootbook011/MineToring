import { Bot, sleep } from "minetoring"

const bot = new Bot()
await bot.init({
    host: '127.0.0.1', // Replace it with the target server host.
    port: 19132,  // Replace it with the target server port.
    offline: true, // If authentication via Xbox Live is required.
    username: 'Steve', // Bot username on the server.
    // if you or the server have connection problems, it is recommended to switch to `false`.
    pingBeforeConnect: true, 
    // Sometimes the bot cannot automatically determine the version, if there are problems, then fill in this field yourself.
    version: "1.21.50", 
})
await bot.connect()

// Necessary to ensure that client is loaded at the time of sending packets
await bot.waitUntilSpawn()

bot.chat.send('Hello World!')
await sleep(500) // Waiting for the server to process the packet.

bot.disconnect()