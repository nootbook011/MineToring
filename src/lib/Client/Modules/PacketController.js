import { BaseModule } from "./BaseModule.js"

export class PacketController extends BaseModule {
    queue(name, data) { this.bot.client.queue(name, data) }
    write(name, data) { this.bot.client.write(name, data) }
    on(name, callback) { this.bot.client.on(name, callback) }
    once(name, callback) { this.bot.client.once(name, callback) }
    off(name, callback) { this.bot.client.off(name, callback) }
    listeners() { return this.bot.client.listeners() }
}