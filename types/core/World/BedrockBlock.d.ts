export class BedrockBlock extends BedrockDependencies {
    static copyFrom(Block: any): BedrockBlock;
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
    create(id: any, secondLayerId: any, nbt: any, isRuntime?: boolean): this;
    #private;
}
import { BedrockDependencies } from "#Core/World/BedrockRegistry";
//# sourceMappingURL=BedrockBlock.d.ts.map