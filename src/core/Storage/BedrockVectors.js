const toZigZag = (v) => {
    const val = BigInt(Math.trunc(v))
    return (val << 1n) ^ (val >> 63n)
}

const fromZigZag = (v) => {
    const val = BigInt(v)
    return (val >> 1n) ^ (-(val & 1n))
}

const MASK22 = (1n << 22n) - 1n

// v3

/**
 * @typedef {{ x: number, y: number, z: number }} Vector3type
 */

export function V3(x, y, z) { return { x, y, z } }

export class Vector3 {
    static update(target, x, y, z) {
        let changed = false
        if (Number.isFinite(x) && x !== target.x) { target.x = x; changed = true }
        if (Number.isFinite(y) && y !== target.y) { target.y = y; changed = true }
        if (Number.isFinite(z) && z !== target.z) { target.z = z; changed = true }
        return changed
    }

    static isValid(v3) {
        return Number.isFinite(v3?.x)
            && Number.isFinite(v3?.y)
            && Number.isFinite(v3?.z)
    }

    static fromChunk(x, y, z) { return V3(x << 4, y << 4, z << 4) }
    static toChunk(x, y, z) { return V3(x >> 4, y >> 4, z >> 4) }
    static toLocal(x, y, z) { return V3(x & 0xF, y & 0xF, z & 0xF) }

    static packChunk(x, y, z) {
        return ((x & 0xF) << 8) | ((z & 0xF) << 4) | (y & 0xF)
    }
    static unpackChunk(packed) {
        return V3((packed >> 8) & 0xF, packed & 0xF, (packed >> 4) & 0xF)
    }

    static repackChunkToWorld(packedChunk, dx, dy, dz) {
        return Vector3.pack(
            ((packedChunk >> 8) & 0xF) + dx ?? 0,
            (packedChunk & 0xF) + dy ?? 0,
            ((packedChunk >> 4) & 0xF) + dz ?? 0
        )
    }

    static pack(x, y, z) {
        return (toZigZag(x) << 44n) | (toZigZag(y) << 22n) | toZigZag(z)
    }
    static unpack(packed) {
        return V3(
            Number(fromZigZag(packed >> 44n)),
            Number(fromZigZag((packed >> 22n) & MASK22)),
            Number(fromZigZag(packed & MASK22))
        )
    }
}

// v2

/**
 * @typedef {{ x: number, z: number }} Vector2type
 */

export function V2(x, z) { return { x, z } }

export class Vector2 {
    static update(target, x, z) {
        let changed = false
        if (Number.isFinite(x) && x !== target.x) { target.x = x; changed = true }
        if (Number.isFinite(z) && z !== target.z) { target.z = z; changed = true }
        return changed
    }

    static isValid(v2) {
        return Number.isFinite(v2?.x) && Number.isFinite(v2?.z)
    }

    static fromChunk(x, z) { return V2(x << 4, z << 4) }
    static toChunk(x, z) { return V2(x >> 4, z >> 4) }
    static toLocal(x, z) { return V2(x & 0xF, z & 0xF) }

    static packChunk(x, z) {
        return ((x & 0xF) << 4) | (z & 0xF)
    }
    static unpackChunk(packed) {
        return V2((packed >> 4) & 0xF, packed & 0xF)
    }

    static repackChunk(packedChunk, dx, dz) {
        return Vector2.pack(
            ((packedChunk >> 4) & 0xF) + dx,
            (packedChunk & 0xF) + dz
        )
    }

    static pack(x, z) {
        return (toZigZag(x) << 22n) | toZigZag(z)
    }
    static unpack(packed) {
        return V2(
            Number(fromZigZag(packed >> 22n)),
            Number(fromZigZag(packed & MASK22))
        )
    }
}