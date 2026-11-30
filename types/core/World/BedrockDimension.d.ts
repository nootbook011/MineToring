import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import { EventEmitter } from 'node:events';
import { BedrockChunk } from "./BedrockChunk.js";
export type V3type = import("#Core/Storage/BedrockVectors").V3type;
/**
 * @typedef {import("#Core/Storage/BedrockVectors").V3type} V3type
 */
export declare class BedrockDimension extends BedrockPlugins {
    #private;
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    events: EventEmitter<any>;
    /** @type {Map<number, BedrockChunk>} */
    map: Map<number, BedrockChunk>;
    get id(): number;
    set id(id: number);
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(id: any): this;
    isYInDimensionBounds(y: any): boolean;
    getOrCreateChunk(x: any, z: any): BedrockChunk;
    createChunk(x: any, z: any): BedrockChunk;
    /**
     * Returns the BedrockChunk at the specified coordinates.
     * @param {number} x Chunk X
     * @param {number} z Chunk Z
     * @returns {BedrockChunk|undefined}
     */
    getChunk(x: number, z: number): BedrockChunk | undefined;
    setChunk(x: any, z: any, chunk: any): void;
    /**
     * Returns the full class of the block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {import("./BedrockBlock.js").BedrockBlock|undefined}
     */
    getBlock(x: number, y: number, z: number): import("./BedrockBlock.js").BedrockBlock | undefined;
    /**
     * Set block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {import("#World/BedrockBlock").BedrockBlock} block
     * @throws {ChunkAccessError}
     */
    setBlock(x: number, y: number, z: number, block: import("#World/BedrockBlock").BedrockBlock): void;
    /**
     *
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} [l=0] - layer of block
     * @returns {import('minecraft-data').IndexedBlock|undefined}
     */
    getBlockMetadata(x: number, y: number, z: number, l?: number): import('minecraft-data').IndexedBlock | undefined;
    /**
     * Returns RuntimeId of the block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} [l=0] Layer of block id
     * @returns {number|undefined}
     */
    getBlockId(x: number, y: number, z: number, l?: number): number | undefined;
    setBlockId(x: any, y: any, z: any, l: any, id: any): void;
    getBlockEntity(x: any, y: any, z: any): object;
    hasBlockEntity(x: any, y: any, z: any): boolean;
    setBlockEntity(x: any, y: any, z: any, rawNBT: any): void;
    deleteBlockEntity(x: any, y: any, z: any): boolean;
    /**
     * Returns the Biome Data from Minecraft-Data lib at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {import("minecraft-data").Biome|undefined}
     */
    getBiome(x: number, y: number, z: number): import("minecraft-data").Biome | undefined;
    getBiomeId(x: any, y: any, z: any): any;
    setBiomeId(x: any, y: any, z: any, id: any): void;
    /**
     * Returns generator with all the blocks in the area.
     * @param {V3type} from - World coordinates of area angle.
     * @param {V3type} to - World coordinates of area angle.
     */
    getBlocks(from: V3type, to: V3type): {
        iterator: Generator<{
            x: any;
            y: any;
            z: any;
        }, void, unknown>;
        length: number;
    };
    /**
     * Efficient method for searching data inside the world.
     * @param {Set<Number>} targetsIds
     * @param {V3type} from - Coordinates of the search angle.
     * @param {V3type} to - Coordinates of the search angle.
     */
    findBlocks(targetsIds: Set<number>, from: V3type, to: V3type): {
        iterator: Generator<{
            x: any;
            y: any;
            z: any;
        }, void, unknown>;
        length: number;
    };
}
//# sourceMappingURL=BedrockDimension.d.ts.map