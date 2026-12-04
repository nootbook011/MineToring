/**
 * @template {Record<PropertyKey, PropertyKey>} T
 * @param {T} obj
 * @returns {{ [K in keyof T as T[K]]: K }}
 */
export function reverseObject<T extends Record<PropertyKey, PropertyKey>>(obj: T): { [K in keyof T as T[K]]: K; };
export function hasData(obj: any): boolean;
export function sleep(ms: any): Promise<any>;
export function showValue(val: any): string;
export function recurseUpdate(target: any, source: any): void;
export const nullEmitter: Readonly<NullEmitter>;
declare class NullEmitter extends EventEmitter<any> {
    constructor(options?: EventEmitter.EventEmitterOptions);
    emit(): boolean;
    on(): this;
    addListener(): this;
    once(): this;
    prependListener(): this;
    prependOnceListener(): this;
}
import { EventEmitter } from 'node:events';
export {};
//# sourceMappingURL=extraFunctions.d.ts.map