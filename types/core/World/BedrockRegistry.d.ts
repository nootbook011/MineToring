export class BedrockRegistry {
    /**
     * Initializes the game data from `minecraft-data` and merges it into a class.
     * @param {string} bedrockVersion
     * String of the game version.
     *
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    constructor(bedrockVersion: string);
    blockStateIdsByRuntimeId: {};
    blockRuntimeIdsByStateIds: any[];
    blocksByRuntimeId: {};
    /**
     * @template {keyof BedrockRegistryInstance} K
     * @template {BedrockRegistryInstance[K] extends Array<infer T> ? T : BedrockRegistryInstance[K][keyof BedrockRegistryInstance[K]]} T
     * @param {(value: T) => boolean} callBack
     * @param {K} field
     * @returns {Array<T>}
     */
    find<K extends keyof BedrockRegistryInstance, T extends BedrockRegistryInstance[K] extends Array<infer T_1> ? T_1 : BedrockRegistryInstance[K][keyof BedrockRegistryInstance[K]]>(callBack: (value: T) => boolean, field: K): Array<T>;
    initBlocks(hashGenerator: any): void;
    loadBlockRuntimeIds(hashGenerator: any): void;
    loadBlockShapes(): any;
    loadBlockStates(): void;
    loadItemStates(itemStates: any): void;
    itemsArray: any[];
    items: any;
    itemsByName: any;
    itemsByRuntimeId: any;
    writeItemStates(): {
        name: string;
        runtime_id: any;
        component_based: boolean;
    }[];
}
export class BedrockDependencies extends BedrockPlugins {
    /**
     * Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.
     * @param {BedrockRegistry|string} registryOrVersion
     * A ready-made register or string of the game version.
     *
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    constructor(registryOrVersion: BedrockRegistry | string);
    /**
     * Register with game data from `minecraft-data`
     * @type {BedrockRegistry & import('minecraft-data').IndexedData}
     */
    registry: BedrockRegistry & import("minecraft-data").IndexedData;
    /**
     * Initializes the `BedrockRegistry` class in `.registry` for the specified game version.
     * @param {string} version
     * String of the game version.
     *
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    init(version: string): this;
    /** provides the current version of `.registry` inside the class. */
    get version(): string;
}
import { BedrockPlugins } from '#Core/Storage/BedrockPlugins';
//# sourceMappingURL=BedrockRegistry.d.ts.map