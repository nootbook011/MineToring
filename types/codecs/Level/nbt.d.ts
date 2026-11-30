/**
 * LevelDB NBT Codec! Use to load/save in disk or load hashed RuntimeIds.
 */
export declare class NBTCodecLevel {
    #private;
    static decode(buffer: any): false | {
        type: string;
        name: any;
        value: any;
    };
    static encode(object: any): Buffer<ArrayBuffer>;
}
export declare function blocksRuntimeIdsHashGenerator(name: any, states: any): number;
//# sourceMappingURL=nbt.d.ts.map