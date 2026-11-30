import { BedrockEntity } from "./BedrockEntity.js";
import { BedrockItemStack } from "#World/BedrockItemStack";
export declare class BedrockItemEntity extends BedrockEntity {
    id: number;
    /** @type {BedrockItemStack} */
    itemStack: BedrockItemStack;
    create(uniqueId: any, runtimeId: any, itemStack: any): this;
}
//# sourceMappingURL=BedrockItemEntity.d.ts.map