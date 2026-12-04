export class ClientPacketSession extends BasePlugin {
    get client(): import("../../CustomPClient.js").CustomPClient;
    injector(bot: any): void;
    startPacketSession(): Promise<void>;
    startConnecting(): Promise<any>;
    startSpawning(): Promise<void>;
    #private;
}
import { BasePlugin } from "#lib/Client/Modules/BaseModule";
//# sourceMappingURL=ClientPacketSession.d.ts.map