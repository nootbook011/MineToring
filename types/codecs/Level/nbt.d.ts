export function blocksRuntimeIdsHashGenerator(name: any, states: any): number;
/**
 * LevelDB NBT Codec! Use to load/save in disk or load hashed RuntimeIds.
 */
export class NBTCodecLevel {
    static decode(buffer: any): false | {
        type: string;
        name: any;
        value: any;
    };
    static encode(object: any): Buffer<ArrayBuffer>;
    static #readTag(stream: any): {
        type: string;
        name: any;
        value: any;
    };
    static #readString(stream: any): any;
    static #readPayload(stream: any, typeId: any): any;
    static #writeTag(stream: any, tag: any): any;
    static #writeString(stream: any, str: any): void;
    static #writePayload(stream: any, typeId: any, value: any): any;
}
//# sourceMappingURL=nbt.d.ts.map