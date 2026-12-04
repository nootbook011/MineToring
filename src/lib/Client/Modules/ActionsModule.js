import { BaseModule } from '#lib/Client/Modules/BaseModule'
import { PhysicsModule } from './PhysicsModule/PhysicsModule.js'

export class ActionsModule extends BaseModule {
    static name = 'actions'
    get protocol() { return this.bot.protocol }

    injector(bot) {
        bot.actions = this
    }

    /**
     * Sends packets to respawn the bots player to the server.
     */
    respawn() {
        this.protocol.send("respawn")
        this.protocol.send("player_action", { action: "respawn" })
    }

    /**
     * Smoothly changes the `yaw` and `pitch` parameters in `bot.player`, which will eventually become the requested values.
     * 
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {number} yaw Requested yaw for bots player.
     * @param {number} pitch Requested pitch for bots player.
     * @param speed Determines how fast the parameters will change, if 0, then the values will be set immediately.
     */
    async look(yaw, pitch, speed = 0) {
        if (!this.bot.hasPlugin(PhysicsModule)) return this.bot.log('warn', `PhysicsModule is turned off, the methods associated with it do not work!`)
        return new Promise((res) => {
            const bot = this.bot
            if (!speed) {
                bot.player.yaw = yaw
                bot.player.pitch = pitch
            }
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

    /**
     * Directs the bot's rotation to the requested Vector3 with the specified rotation speed
     * 
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {import('#Core/Storage/BedrockVectors').Vector3type} targetV3 
     * @param speed if 0, then the values will be set immediately.
     */
    async lookAt(targetV3, speed = 0) {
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
     * Keeps the fields of the bot's `MovementController` object requested in the array for a set number of ticks enabled, then turns them off.
     * 
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {number} ticks The number of ticks in which the specified parameters will be enabled.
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