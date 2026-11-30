/**
 * Network NBT Codec! Use only in protocol.
 */
export declare class NBTCodecNetwork {
    #private;
    static decode(buffer: any): false | {
        type: string;
        name: any;
        value: any;
    };
    static encode(object: any): Buffer<ArrayBuffer>;
}
//# sourceMappingURL=nbt.d.ts.map