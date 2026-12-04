export class PalettedStorage {
    static copyFrom(other: any): PalettedStorage;
    constructor(storage?: any, palette?: any);
    bitsPerBlock: any;
    blocksPerWord: any;
    wordsCount: any;
    mask: any;
    byteLength: any;
    set palette(array: any[]);
    get palette(): any[];
    set storage(array: any);
    get storage(): any;
    get isEmpty(): boolean;
    create(bitsPerBlock?: number): this;
    readBits(index: any, offset: any): number;
    writeBits(index: any, offset: any, data: any): void;
    initBits(index: any, offset: any, data: any): void;
    getBitIndex(x: any, y: any, z: any): number;
    getPaletteIndex(x: any, y: any, z: any): number;
    setPaletteIndex(x: any, y: any, z: any, i: any): void;
    get(x: any, y: any, z: any): any;
    set(x: any, y: any, z: any, id: any): void;
    forEach(callback: any): void;
    search(targetIds: any): false | number[];
    read(stream: any): void;
    write(stream: any): void;
    #private;
}
export class ProxyPalettedStorage {
    constructor(palettedStorage: any);
    getBitIndex(x: any, y: any, z: any): number;
    getPaletteIndex(x: any, y: any, z: any): number;
    readBits(index: any, offset: any): number;
    get(x: any, y: any, z: any): any;
    write(stream: any): void;
    get isEmpty(): boolean;
    get storage(): any;
    get palette(): any[];
    forEach(callback: any): void;
    search(targetIds: any): false | number[];
    create(): PalettedStorage;
    #private;
}
//# sourceMappingURL=PalettedStorage.d.ts.map