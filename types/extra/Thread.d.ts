export class Thread {
    get length(): number;
    next(): any;
    push(value: any): void;
    clear(): void;
    [Symbol.iterator](): Generator<any, void, unknown>;
    #private;
}
//# sourceMappingURL=Thread.d.ts.map