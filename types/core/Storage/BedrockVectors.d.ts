/**
 * @typedef {{ x: number, y: number, z: number }} Vector3type
 */
export function V3(x: any, y: any, z: any): {
    x: any;
    y: any;
    z: any;
};
/**
 * @typedef {{ x: number, z: number }} Vector2type
 */
export function V2(x: any, z: any): {
    x: any;
    z: any;
};
export class Vector3 {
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
export class Vector2 {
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
export type Vector3type = {
    x: number;
    y: number;
    z: number;
};
export type Vector2type = {
    x: number;
    z: number;
};
//# sourceMappingURL=BedrockVectors.d.ts.map