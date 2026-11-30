import { BaseModule } from "./BaseModule.js";
export declare class PacketController extends BaseModule {
    queue(name: any, data: any): void;
    write(name: any, data: any): void;
    on(name: any, callback: any): void;
    once(name: any, callback: any): void;
    off(name: any, callback: any): void;
    listeners(): ((...args: any[]) => void)[];
}
//# sourceMappingURL=PacketController.d.ts.map