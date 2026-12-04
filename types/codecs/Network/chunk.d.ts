export class ChunkBiomesCodec {
    static decode(payload: any, BChunk: any): boolean;
    static encode(BChunk: any): Buffer<ArrayBuffer>;
}
export class ChunkBorderBlocksCodec {
    static decode(payload: any): false | number[];
    static encode(data: any): Buffer<ArrayBuffer>;
}
//# sourceMappingURL=chunk.d.ts.map