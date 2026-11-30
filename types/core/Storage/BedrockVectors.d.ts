export type V3type = {
    x: number;
    y: number;
    z: number;
};
/**
 * @typedef {{ x: Number, y: Number, z: Number }} V3type
 */
export declare function V3(x: any, y: any, z: any): {
    x: any;
    y: any;
    z: any;
};
export declare class Vector3 {
    static update(target: any, x: any, y: any, z: any): boolean;
    static isValid(v3: any): boolean;
    static fromChunk(x: any, y: any, z: any): {
        x: any;
        y: any;
        z: any;
    };
    static toChunk(x: any, y: any, z: any): {
        x: any;
        y: any;
        z: any;
    };
    static toLocal(x: any, y: any, z: any): {
        x: any;
        y: any;
        z: any;
    };
    static packChunk(x: any, y: any, z: any): number;
    static unpackChunk(packed: any): {
        x: any;
        y: any;
        z: any;
    };
    static repackChunkToWorld(packedChunk: any, dx: any, dy: any, dz: any): bigint;
    static pack(x: any, y: any, z: any): bigint;
    static unpack(packed: any): {
        x: any;
        y: any;
        z: any;
    };
}
export type V2type = {
    x: number;
    z: number;
};
/**
 * @typedef {{ x: Number, z: Number }} V2type
 */
export declare function V2(x: any, z: any): {
    x: any;
    z: any;
};
export declare class Vector2 {
    static update(target: any, x: any, z: any): boolean;
    static isValid(v2: any): boolean;
    static fromChunk(x: any, z: any): {
        x: any;
        z: any;
    };
    static toChunk(x: any, z: any): {
        x: any;
        z: any;
    };
    static toLocal(x: any, z: any): {
        x: any;
        z: any;
    };
    static packChunk(x: any, z: any): number;
    static unpackChunk(packed: any): {
        x: any;
        z: any;
    };
    static repackChunk(packedChunk: any, dx: any, dz: any): bigint;
    static pack(x: any, z: any): bigint;
    static unpack(packed: any): {
        x: any;
        z: any;
    };
}
//# sourceMappingURL=BedrockVectors.d.ts.map