import { PalettedStorage } from "#Core/Storage/Binary/PalettedStorage";
import { BedrockSubChunk } from "./BedrockSubChunk.js";
import { BedrockBlock } from "./BedrockBlock.js";
export declare class BedrockChunk {
    #private;
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    dimension: number;
    biomes: {};
    subChunks: {};
    get position(): {
        x: any;
        z: any;
    };
    set position(v2: {
        x: any;
        z: any;
    });
    get from(): {
        x: any;
        y: any;
        z: any;
    };
    get to(): {
        x: any;
        y: any;
        z: any;
    };
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(x: any, z: any, dimension: any): this;
    get hasBiomes(): boolean;
    get hasSubChunks(): boolean;
    /**
     * Efficient method for searching data inside the chunk.
     * @param {Set<Number>} targetsIds
     */
    findBlocks(targetsIds: Set<number>): {
        iterator: Generator<{
            x: any;
            y: any;
            z: any;
        }, void, unknown>;
        length: number;
    };
    /**
     * Returns a subchunk class in the Y column. If it is missing and located within Y coordinate of dimension, it creates a new empty subchunk and returns it.
     * @param {number} y - Y coordinate of subchunk
     * @returns {BedrockSubChunk}
     */
    getOrCreateSubChunk(y: number): BedrockSubChunk;
    /**
     * Create and return empty subchunk.
     * @param {number} y - Y coordinate of subchunk
     * @returns {BedrockSubChunk}
     */
    createSubChunk(y: number): BedrockSubChunk;
    /**
     * Returns a SubChunk class in the Y column.
     * @param {number} y - Y coordinate of SubChunk.
     * @returns {BedrockSubChunk|undefined}
     */
    getSubChunk(y: number): BedrockSubChunk | undefined;
    /**
     * Set SubChunk class to Y column.
     * @param {number} y - Y coordinate of SubChunk.
     * @param {BedrockSubChunk} subChunk
     */
    setSubChunk(y: number, subChunk: BedrockSubChunk): void;
    /**
     * @param {number} y
     * @returns {PalettedStorage}
     */
    getOrCreateBiomeSection(y: number): PalettedStorage;
    /**
     * @param {number} y
     * @returns {PalettedStorage}
     */
    createBiomeSection(y: number): PalettedStorage;
    /**
     * @param {number} y
     * @returns {PalettedStorage|undefined}
     */
    getBiomeSection(y: number, lazy?: boolean): PalettedStorage | undefined;
    /**
     * @param {number} y
     */
    setBiomeSection(y: number, biomeSection: any): void;
    /**
     * Returns the Biome Data from Minecraft-Data lib at the chunk local coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns
     */
    getBiome(x: number, y: number, z: number): import("minecraft-data").Biome;
    getBiomeId(x: any, y: any, z: any): any;
    setBiomeId(x: any, y: any, z: any, id: any): void;
    getBlock(x: any, y: any, z: any): BedrockBlock;
    setBlock(x: any, y: any, z: any, block: any): void;
    getBlockId(x: any, y: any, z: any, l: any): any;
    setBlockId(x: any, y: any, z: any, l: any, id: any): void;
    getBlockEntity(x: any, y: any, z: any): object;
    hasBlockEntity(x: any, y: any, z: any): boolean;
    deleteBlockEntity(x: any, y: any, z: any): boolean;
    setBlockEntity(x: any, y: any, z: any, rawNBT: any): void;
}
//# sourceMappingURL=BedrockChunk.d.ts.map