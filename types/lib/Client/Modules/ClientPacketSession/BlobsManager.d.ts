import { EventEmitter } from 'node:events';
export declare class BlobsManager {
    /** @type {Map<BigInt, Buffer>} */
    hashMap: Map<bigint, Buffer>;
    events: EventEmitter<any>;
    injector(bot: any): void;
    delete(hash: any): boolean;
    get(hash: any): Buffer<ArrayBufferLike>;
    has(hash: any): boolean;
    set(hash: any, data: any): void;
    query(hash: any, callback: any): void;
    clear(): void;
}
//# sourceMappingURL=BlobsManager.d.ts.map