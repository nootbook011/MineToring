import { BaseModule } from '#lib/Client/Modules/BaseModule'
import { statusList } from '../BaseBedrockBot.js'
import { PhysicsModule } from './PhysicsModule/PhysicsModule.js'

export class ActionsModule extends BaseModule {
    static name = 'actions'
    get protocol() { return this.bot.protocol }

    injector(bot) {
        bot.actions = this
        bot.events.on('status', async (status) => {
            if (status !== statusList.Connect) return
            this.actionsEmitter()
        })
    }

    actionsEmitter() {
        const bot = this.bot
        const bindAction = (name, callback) => bot.packets.on(name, callback)
        const emitAction = (name, data) => bot.events.emit(name, data)

        bindAction('text', (p) =>
            emitAction('chat', {
                type: p.type,
                from: bot.playerList.getByUsername(p?.source_name),
                text: p.message,
            })
        )

        bindAction('command_output', (p) =>
            emitAction('command_result', {
                command: p.origin,
                output: p.output,
            })
        )
    }

    chat(text) {
        if (text.startsWith('/')) this.protocol.send("command_request", { text })
        else this.protocol.send("text", { text })
    }

    respawn() {
        this.protocol.send("respawn")
        this.protocol.send("player_action", { action: "respawn" })
    }

    async look(yaw, pitch, speed = 10) {
        if (!this.bot.hasPlugin(PhysicsModule)) return this.bot.log('warn', `PhysicsModule is turned off, the methods associated with it do not work!`)
        return new Promise((res) => {
            const bot = this.bot
            const step = Math.abs(speed) || 1

            const angleDelta = (from, to) => {
                let d = (to - from) % 360
                if (d > 180) d -= 360
                if (d < -180) d += 360
                return d
            }

            const move = (current, target, isAngle) => {
                const delta = isAngle ? angleDelta(current, target) : target - current
                if (Math.abs(delta) <= step) return target
                return current + Math.sign(delta) * step
            }

            const handler = () => {
                bot.player.yaw = move(bot.player.yaw, yaw, true)
                bot.player.pitch = move(bot.player.pitch, pitch, false)

                if (bot.player.yaw === yaw && bot.player.pitch === pitch) {
                    bot.client.off("physicsTick", handler)
                    res()
                }
            }

            bot.client.on("physicsTick", handler)
        })
    }

    async lookAt(targetV3, speed = 10) {
        const { x, y, z } = targetV3
        const pos = this.bot.player.position
        const dx = x - pos.x
        const dy = y - pos.y
        const dz = z - pos.z
        const flat = Math.hypot(dx, dz)

        const yaw = Math.atan2(-dx, dz) * 180 / Math.PI
        const pitch = Math.atan2(-dy, flat) * 180 / Math.PI

        await this.look(yaw, pitch, speed)
    }

    /**
     * 
     * @param {number} ticks 
     * @param {array} controllerKeys 
     */
    async move(ticks, controllerKeys) {
        if (!this.bot.hasPlugin(PhysicsModule)) return this.bot.log('warn', `PhysicsModule is turned off, the methods associated with it do not work!`)
        return new Promise((res) => {
            const bot = this.bot
            let ticksPass = 0

            const switchKeys = (value) => {
                for (const key of controllerKeys) { this.bot.moveController[key] = value }
            }

            const handler = () => {
                if (ticksPass < ticks) {
                    switchKeys(true)
                    ticksPass++
                }
                else {
                    switchKeys(false)
                    bot.client.off("physicsTick", handler)
                    res()
                }
            }

            bot.client.on("physicsTick", handler)
        })
    }
}