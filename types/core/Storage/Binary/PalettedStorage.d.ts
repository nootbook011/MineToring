export declare class PalettedStorage {
    #private;
    bitsPerBlock: any;
    blocksPerWord: any;
    wordsCount: any;
    mask: any;
    byteLength: any;
    get palette(): any[];
    set palette(array: any[]);
    get storage(): any;
    set storage(array: any);
    get isEmpty(): boolean;
    static copyFrom(other: any): PalettedStorage;
    constructor(storage?: any, palette?: any);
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
    search(targetIds: any): false | any[];
    read(stream: any): void;
    write(stream: any): void;
}
export declare class ProxyPalettedStorage {
    #private;
    constructor(palettedStorage: any);
    getBitIndex(x: any, y: any, z: any): any;
    getPaletteIndex(x: any, y: any, z: any): any;
    readBits(index: any, offset: any): any;
    get(x: any, y: any, z: any): any;
    write(stream: any): any;
    get isEmpty(): any;
    get storage(): any;
    get palette(): any[];
    forEach(callback: any): any;
    search(targetIds: any): any;
    create(): PalettedStorage;
}
//# sourceMappingURL=PalettedStorage.d.ts.map