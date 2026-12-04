import { PacketController } from "#lib/Client/Modules/PacketController"

export class BedrockProtocolIO {
    /** @type {PacketController} */
    packets
    packetsHandlers = new Map()
    packetsBuilders = new Map()

    constructor(packets) {
        this.packets = packets
    }

    loadHandler(packet, handler) {
        const packets = this.packets
        const oldHandler = this.getHandler(packet)
        if (oldHandler) packets.off(packet, oldHandler)
        
        this.packetsHandlers.set(packet, handler)
        packets.on(packet, handler)
        return handler
    }
    loadBuilder(packet, builder) { this.packetsBuilders.set(packet, builder); return builder }
    getHandler(packet) { return this.packetsHandlers.get(packet) }
    getBuilder(packet) { return this.packetsBuilders.get(packet) }

    /**
     * 
     * @param {string} name 
     * @param {Record<string, any>} packet 
     */
    handle(name, packet) {
        const handler = this.getHandler(name)
        if (!handler) throw new Error(`Handler for the ${name} packet is not registered.`)
        return handler(packet)
    }
    build(name, ctx) {
        const builder = this.getBuilder(name)
        if (!builder) throw new Error(`Builder for the ${name} packet is not registered.`)
        return builder(ctx)
    }
    send(name, ctx) {
        const packet = this.build(name, ctx)
        this.packets.queue(name, packet)
    }
}