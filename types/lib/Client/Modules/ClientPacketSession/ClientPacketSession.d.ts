import { BasePlugin } from "#lib/Client/Modules/BaseModule";
export declare class ClientPacketSession extends BasePlugin {
    #private;
    static name: string;
    get client(): import("../../CustomPClient.js").CustomPClient;
    injector(bot: any): void;
    startPacketSession(): Promise<void>;
    startConnecting(): Promise<any>;
    startSpawning(): Promise<void>;
}
//# sourceMappingURL=ClientPacketSession.d.ts.map