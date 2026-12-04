export class BedrockProtocolIO {
    constructor(packets: any);
    /** @type {PacketController} */
    packets: PacketController;
    packetsHandlers: Map<any, any>;
    packetsBuilders: Map<any, any>;
    loadHandler(packet: any, handler: any): any;
    loadBuilder(packet: any, builder: any): any;
    getHandler(packet: any): any;
    getBuilder(packet: any): any;
    /**
     *
     * @param {string} name
     * @param {Record<string, any>} packet
     */
    handle(name: string, packet: Record<string, any>): any;
    build(name: any, ctx: any): any;
    send(name: any, ctx: any): void;
}
import { PacketController } from "#lib/Client/Modules/PacketController";
//# sourceMappingURL=BedrockProtocolIO.d.ts.map