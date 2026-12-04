export class BedrockSubChunk extends BedrockDependencies {
    dimension: number;
    /** @type {Array<PalettedStorage>} */
    blocks: Array<PalettedStorage>;
    /** @type {Map<number, object>} */
    blockEntities: Map<number, object>;
    set position(v3: {
        x: any;
        y: any;
        z: any;
    });
    get position(): {
        x: any;
        y: any;
        z: any;
    };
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
    create(x: any, y: any, z: any, dimension: any): this;
    get hasBlocks(): boolean;
    getOrCreateLayer(layer: any): PalettedStorage;
    createLayer(layer: any): PalettedStorage;
    getLayer(layer: any, lazy?: boolean): PalettedStorage;
    setLayer(layer: any, storage: any): void;
    getBlock(x: any, y: any, z: any): BedrockBlock;
    /**
     *
     * @param {BedrockBlock} block
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    setBlock(x: number, y: number, z: number, block: BedrockBlock): void;
    hasBlockEntity(x: any, y: any, z: any): boolean;
    getBlockEntity(x: any, y: any, z: any): any;
    setBlockEntity(x: any, y: any, z: any, rawNBT: any): void;
    deleteBlockEntity(x: any, y: any, z: any): boolean;
    getBlockId(x: any, y: any, z: any, l: any): any;
    setBlockId(x: any, y: any, z: any, l: any, id: any): void;
    #private;
}
import { BedrockDependencies } from "#Core/World/BedrockRegistry";
import { PalettedStorage } from "#Core/Storage/Binary/PalettedStorage";
import { BedrockBlock } from "./BedrockBlock.js";
//# sourceMappingURL=BedrockSubChunk.d.ts.map