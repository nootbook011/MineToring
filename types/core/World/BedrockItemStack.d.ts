export class BedrockItemStack extends BedrockDependencies {
    static copyFrom(itemStack: any): BedrockItemStack;
    id: any;
    count: number;
    nbt: {};
    get name(): string;
    /** @type {import("minecraft-data").Item|undefined} */
    get metadata(): import("minecraft-data").Item | undefined;
    create(id: any, count: any, nbt: any, isRuntime?: boolean): this;
}
import { BedrockDependencies } from "#Core/World/BedrockRegistry";
//# sourceMappingURL=BedrockItemStack.d.ts.map