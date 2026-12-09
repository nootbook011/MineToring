import { V3, Vector3 } from "#Core/Storage/BedrockVectors";
import { Bot, sleep } from "minetoring";
import { permissionLevels, permissionLevelsById, gameModesById } from "minetoring/core/Storage/constants";

const bot = new Bot()
await bot.init({
    username: 'Chaticks',
    settings: {
        viewDistance: 15
    }
})
await bot.connect()
await bot.waitUntilSpawn()

const { world, playerList, chat, player } = bot

class Commands {
    list = {
        'time': [this.clock.bind(this), 'Tell you what time it is in game now'],
        'locate': [this.locator.bind(this), 'Where im and where world spawnpoint'],
        'leave': [this.leave.bind(this), 'Leave the game, work only if you admin'],
        'stats': [this.stats.bind(this), 'My player stats'],
        'myinfo': [this.myinfo.bind(this), 'All the information I have about you'],
        'find': [this.find.bind(this), `Find block at the area. Type coords like in fill command and block name at the end.`],
        'block': [this.block.bind(this), 'Say what block is.'],
        'radar': [this.radar.bind(this), 'Entities that are nearby.'],
        'copyskin': [this.copySkin.bind(this), 'Copy player skin.'],
    }

    async copySkin(data, cmdParts) {
        const targetName = String(cmdParts[1])
        const target = playerList.getByUsername(targetName)
        if (!target) {
            chat.send(`Cannot find player ${targetName}, maybe you spelled it wrong?`)
            return
        }
        else if (!target.skin) {
            chat.send(`No skin data for player ${target.username}.`)
            return
        }

        bot.skin.copySkin(target.skin, true)
    }

    radar() {
        const entities = world.entities
        const players = world.players

        chat.send(`There are ${entities.size - players.size} entities and ${players.size - 1} players next to me`)
    }

    block(data, cmdParts) {
        const v3 = V3(Number(cmdParts[1]), Number(cmdParts[2]), Number(cmdParts[3]))
        if (!Vector3.isValid(v3)) {
            chat.send(`Wrong coordinates!`)
            return
        }
        const block = world.getDimension(player.dimension).getBlock(v3.x, v3.y, v3.z)
        
        if (!block) {
            chat.send(`Too far from me.`)
            return
        }

        chat.send(`Block at ${v3.x} ${v3.y} ${v3.z} is ${block.metadata?.name || block.metadata?.displayName}.`)
        //console.log(simplify(block.entityNBT))
    }

    clock() {
        const weatherString = world.rain ? world.thunder ? 'Thunder' : 'Rain' : 'Clear weather'
        chat.send(`Now ${formatTo12H(world.time)} - ${weatherString}, have a good ${getDayPhase(world.time)}!`)
    }
    locator() {
        const spawnPos = world.settings.spawnpoint
        const { x, y, z } = player.position
        const biome = world.getDimension(player.dimension).getBiome(x, y, z)
        chat.send(`Im on ${Math.floor(x)} ${Math.floor(y)} ${Math.floor(z)}, biome: ${biome?.displayName}${!!player.structure ? `, structure: ${player.structure}` : ''}. Spawn in ${spawnPos.x}, ${spawnPos.y}, ${spawnPos.z}.`)
    }
    stats() {
        chat.send(`Health: ${player.health}, food: ${player.food}, xp: ${player.xp}.`)
    }
    myinfo(data) {
        const target = data.from
        if (!target) return
        const statsText = `${target?.health ? `your health ${target.health.toFixed(0)}, ` : ''}${target?.food ? `food ${target.food}, ` : ''}${target?.xp ? `xp ${target.xp}, ` : ''}`
        chat.send(`That's what I know: your device is ${target.device?.os}, you ${permissionLevelsById[target.permission]} with ${gameModesById[target.gamemode]}. ${statsText}your ip is 162.34.8.. just kidding.`)
    }
    async leave(data) {
        const target = data.from
        if (!target) return
        if (target.permission !== permissionLevels.operator) {
            chat.send('I dont trust you')
        } else {
            chat.send(`Okay, goodbye`)
            await sleep(500)
            bot.disconnect()
        }
    }

    async find(data, cmdParts) {
        const dim = world.getDimension(player.dimension)
        const blockName = cmdParts[7]?.toLowerCase()
        const blockInRegistry = world.registry.blocksByName[blockName]
        if (!blockInRegistry) {
            chat.send(`I dont know block ${blockName}, maybe you spelled it wrong?`)
            return
        }

        const from = V3(Number(cmdParts[1]), Number(cmdParts[2]), Number(cmdParts[3]))
        const to = V3(Number(cmdParts[4]), Number(cmdParts[5]), Number(cmdParts[6]))
        if (!Vector3.isValid(from) || !Vector3.isValid(to)) {
            chat.send(`Wrong coordinates.`)
            return
        }

        const targetIds = world.registry.find((v) => v.name == blockName, "blocks").map((v) => v.states[0].runtimeId )
        const blocks = dim.findBlocks(targetIds, from, to)

        chat.send(`Found ${blocks.length} results around.`)
        await sleep(500)
        if (blocks.length === 0) {
            chat.send(`There nothing what you search.`)
            return
        }
        chat.send(`There first ${blocks.length >= 5 ? "5" : blocks.length} results:`)
        for (let i = 0; i < 5; i++) {
            const nextV3 = blocks.iterator.next()
            if (nextV3.done) break

            const { x, y, z } = nextV3.value
            const block = dim.getBlock(x, y, z)
            if (!block) continue
            await sleep(500)
            chat.send(`${block.metadata?.displayName || block.metadata?.name}: ${block.position.x}, ${block.position.y}, ${block.position.z}`)
        }
    }
}
const commands = new Commands()

chat.send(`Hello everybody! I - ${bot.username}, a chatbot built on MineToring framework!`)
await sleep(500)
chat.send(`Here's what I can do:`)
for (const cmd in commands.list) {
    await sleep(500)
    chat.send(`${cmd}: ${commands.list[cmd][1]}`)
}

bot.player.events.on('death', () => {
    bot.motion.respawn()
})

bot.events.on('chat', async (data) => {
    const { text, from, type } = data
    if (type !== 'chat' || !text || from?.username == bot.username) return
    const cmdParts = text.split(' ')
    const cmd = commands.list[cmdParts[0].toLowerCase()]
    if (!cmd) return

    bot.log('commands', `Bot execute ${cmdParts[0]} command`, 1)

    await cmd[0](data, cmdParts)
})

const dayCycle = {
    0: 'morning',
    2000: 'day',
    6000: 'afternoon',
    12000: 'evening',
    13000: 'night',
    23000: 'sunrise',
}
function getDayPhase(ticks) {
    const timeOfDay = ticks % 24000
    const phases = Object.keys(dayCycle)
        .map(Number)
        .sort((a, b) => a - b)

    let currentPhase = dayCycle[phases[0]]
    for (const phase of phases) {
        if (timeOfDay >= phase) {
            currentPhase = dayCycle[phase]
        } else {
            break
        }
    }

    return currentPhase
}
function formatTo12H(ticks) {
    const timeOfDay = ticks % 24000

    let totalHours = (timeOfDay / 1000) + 6
    if (totalHours >= 24) totalHours -= 24

    const hours24 = Math.floor(totalHours)
    const minutes = Math.floor((totalHours % 1) * 60)

    const period = hours24 >= 12 ? 'PM' : 'AM'
    let hours12 = hours24 % 12
    if (hours12 === 0) hours12 = 12

    const formattedMinutes = minutes.toString().padStart(2, '0')

    return `${hours12}:${formattedMinutes} ${period}`
}