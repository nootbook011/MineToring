export type IndexedData = import('minecraft-data').IndexedData;
export type BedrockRegistryInstance = BedrockRegistry & IndexedData;
/**
 * @typedef {import('minecraft-data').IndexedData} IndexedData
 */
/**
 * @typedef {BedrockRegistry & IndexedData} BedrockRegistryInstance
 */
export declare class BedrockRegistry {
    itemsArray: any[];
    items: any;
    itemsByName: any;
    itemsByRuntimeId: any;
    blockStateIdsByRuntimeId: {};
    blockRuntimeIdsByStateIds: any[];
    blocksByRuntimeId: {};
    constructor(bedrockVersion: any);
    /**
     * @template {keyof BedrockRegistryInstance} K
     * @template {BedrockRegistryInstance[K] extends Array<infer T> ? T : BedrockRegistryInstance[K][keyof BedrockRegistryInstance[K]]} T
     * @param {(value: T) => boolean} callBack
     * @param {K} field
     * @returns {Array<T>}
     */
    find<K extends keyof BedrockRegistryInstance, T extends BedrockRegistryInstance[K] extends Array<infer T> ? T : BedrockRegistryInstance[K][keyof BedrockRegistryInstance[K]]>(callBack: (value: T) => boolean, field: K): Array<T>;
    initBlocks(hashGenerator: any): void;
    loadBlockRuntimeIds(hashGenerator: any): void;
    loadBlockShapes(): any;
    loadBlockStates(): void;
    loadItemStates(itemStates: any): void;
    writeItemStates(): any[];
}
//# sourceMappingURL=BedrockRegistry.d.ts.map