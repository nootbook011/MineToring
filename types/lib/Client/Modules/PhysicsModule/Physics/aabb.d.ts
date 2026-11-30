export declare class AABB {
    minX: any;
    minY: any;
    minZ: any;
    maxX: any;
    maxY: any;
    maxZ: any;
    constructor(x0: any, y0: any, z0: any, x1: any, y1: any, z1: any);
    static fromBedrock(cx: any, cy: any, cz: any, sx: any, sy: any, sz: any): AABB;
    clone(): AABB;
    floor(): this;
    extend(dx: any, dy: any, dz: any): this;
    contract(x: any, y: any, z: any): this;
    expand(x: any, y: any, z: any): this;
    offset(x: any, y: any, z: any): this;
    computeOffsetX(other: any, offsetX: any): any;
    computeOffsetY(other: any, offsetY: any): any;
    computeOffsetZ(other: any, offsetZ: any): any;
    intersects(other: any): boolean;
}
//# sourceMappingURL=aabb.d.ts.map