import { BedrockPlugins } from '#Core/Storage/BedrockPlugins';
export declare class BedrockBlock extends BedrockPlugins {
    #private;
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    id: number;
    secondLayerId: number;
    stateId: any;
    nbt: {};
    get metadata(): import("minecraft-data").IndexedBlock;
    get secondLayerMetadata(): import("minecraft-data").IndexedBlock;
    get states(): object;
    get name(): string;
    get runtimeId(): any;
    get secondLayerRuntimeId(): any;
    get position(): {
        x: any;
        y: any;
        z: any;
    };
    set position(v3: {
        x: any;
        y: any;
        z: any;
    });
    static copyFrom(Block: any): BedrockBlock;
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(id: any, secondLayerId: any, nbt: any, isRuntime?: boolean): this;
}
//# sourceMappingURL=BedrockBlock.d.ts.map