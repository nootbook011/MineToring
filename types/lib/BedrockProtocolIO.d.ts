import { PacketController } from "#lib/Client/Modules/PacketController";
export declare class BedrockProtocolIO {
    /** @type {PacketController} */
    packets: PacketController;
    packetsHandlers: Map<any, any>;
    packetsBuilders: Map<any, any>;
    constructor(packets: any);
    loadHandler(packet: any, handler: any): any;
    loadBuilder(packet: any, builder: any): any;
    getHandler(packet: any): any;
    getBuilder(packet: any): any;
    /**
     *
     * @param {string} name
     * @param {object} packet
     */
    handle(name: string, packet: object): any;
    build(name: any, ctx: any): any;
    send(name: any, ctx: any): void;
}
//# sourceMappingURL=BedrockProtocolIO.d.ts.map