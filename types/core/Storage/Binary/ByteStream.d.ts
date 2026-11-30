export declare class ByteStream {
    buffer: Buffer<ArrayBuffer>;
    size: number;
    readOffset: number;
    writeOffset: number;
    /**
     *
     * @param {Array|Buffer|ByteStream} payload
     * @returns {ByteStream|false}
     */
    static from(payload: any[] | Buffer | ByteStream): ByteStream | false;
    constructor(buffer: any);
    resizeForWriteIfNeeded(bytes: any): void;
    readByte(): number;
    writeUInt8(value: any): void;
    writeUInt16LE(value: any): void;
    writeUInt32LE(value: any): void;
    writeUInt64LE(value: any): void;
    writeFloatLE(value: any): void;
    writeDoubleLE(value: any): void;
    writeUInt16BE(value: any): void;
    writeUInt32BE(value: any): void;
    writeUInt64BE(value: any): void;
    writeInt8(value: any): void;
    writeInt16LE(value: any): void;
    writeInt32LE(value: any): void;
    writeInt64LE(value: any): void;
    writeInt16BE(value: any): void;
    writeInt32BE(value: any): void;
    writeInt64BE(value: any): void;
    writeFloatBE(value: any): void;
    writeDoubleBE(value: any): void;
    readUInt8(): number;
    readUInt16LE(): number;
    readUInt32LE(): number;
    readUInt64LE(): bigint;
    readUInt16BE(): number;
    readUInt32BE(): number;
    readUInt64BE(): bigint;
    readInt8(): number;
    readInt16LE(): number;
    readInt32LE(): number;
    readInt64LE(): bigint;
    readFloatLE(): number;
    readDoubleLE(): number;
    writeStringNT(value: any, encoding?: string): void;
    writeStringRaw(value: any, encoding?: string): void;
    writeBuffer(value: any): void;
    readStringNT(encoding?: string): string;
    readBuffer(length: any): Buffer<ArrayBuffer>;
    writeVarInt(value: any): void;
    readVarInt(): number;
    writeVarLong(value: any): void;
    readVarLong(): bigint;
    writeZigZagVarInt(value: any): void;
    readZigZagVarInt(): number;
    writeZigZagVarlong(value: any): void;
    readZigZagVarLong(): bigint;
    peekUInt8(): number;
    peek(): number;
    getBuffer(): Buffer<ArrayBuffer>;
}
//# sourceMappingURL=ByteStream.d.ts.map