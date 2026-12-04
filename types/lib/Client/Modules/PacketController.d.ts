export class PacketController extends BaseModule {
    queue(name: any, data: any): void;
    write(name: any, data: any): void;
    on(name: any, callback: any): void;
    once(name: any, callback: any): void;
    off(name: any, callback: any): void;
    listeners(): ((...args: any[]) => void)[];
}
import { BaseModule } from "./BaseModule.js";
//# sourceMappingURL=PacketController.d.ts.map