/**
 * @typedef {0|1|2} dimensionIdsType
 * - 0 - overworld
 * - 1 - nether
 * - 2 - the end
 */
export class BedrockDimension extends BedrockDependencies {
    events: EventEmitter<any>;
    /** @type {Map<number, BedrockChunk>} */
    map: Map<number, BedrockChunk>;
    set id(id: dimensionIdsType);
    /** @type {dimensionIdsType} */
    get id(): dimensionIdsType;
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
    getBlockMetadata(x: number, y: number, z: number, l?: number): import("minecraft-data").IndexedBlock | undefined;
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
    getBlockEntity(x: any, y: any, z: any): any;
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
     * @typedef {import("#Core/Storage/BedrockVectors").Vector3type} V3type
     */
    /**
     * Returns generator with all the blocks in the area.
     * @param {V3type} from - World coordinates of area angle.
     * @param {V3type} to - World coordinates of area angle.
     */
    getBlocks(from: import("#Core/Storage/BedrockVectors").Vector3type, to: import("#Core/Storage/BedrockVectors").Vector3type): {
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
    findBlocks(targetsIds: Set<number>, from: import("#Core/Storage/BedrockVectors").Vector3type, to: import("#Core/Storage/BedrockVectors").Vector3type): {
        iterator: Generator<{
            x: any;
            y: any;
            z: any;
        }, void, unknown>;
        length: number;
    };
    #private;
}
/**
 * - 0 - overworld
 * - 1 - nether
 * - 2 - the end
 */
export type dimensionIdsType = 0 | 1 | 2;
import { BedrockDependencies } from "#Core/World/BedrockRegistry";
import { EventEmitter } from 'node:events';
import { BedrockChunk } from "./BedrockChunk.js";
//# sourceMappingURL=BedrockDimension.d.ts.map