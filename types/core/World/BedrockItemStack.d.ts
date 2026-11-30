import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
export declare class BedrockItemStack extends BedrockPlugins {
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    id: any;
    count: number;
    nbt: {};
    get name(): string;
    /** @type {import("minecraft-data").Item|undefined} */
    get metadata(): import("minecraft-data").Item | undefined;
    static copyFrom(itemStack: any): BedrockItemStack;
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(id: any, count: any, nbt: any, isRuntime?: boolean): this;
}
//# sourceMappingURL=BedrockItemStack.d.ts.map