import { EventEmitter } from 'node:events';
declare class NullEmitter extends EventEmitter {
    emit(): boolean;
    on(): this;
    addListener(): this;
    once(): this;
    prependListener(): this;
    prependOnceListener(): this;
}
export declare const nullEmitter: Readonly<NullEmitter>;
export declare function hasData(obj: any): boolean;
export declare function sleep(ms: any): Promise<any>;
export declare function showValue(val: any): string;
export declare function recurseUpdate(target: any, source: any): void;
export {};
//# sourceMappingURL=extraFunctions.d.ts.map