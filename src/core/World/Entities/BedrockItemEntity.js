import { BedrockEntity } from "./BedrockEntity.js";
import { BedrockItemStack } from "#World/BedrockItemStack";

export class BedrockItemEntity extends BedrockEntity {
    id = 57 // item
    /** @type {BedrockItemStack} */
    itemStack

    create(uniqueId, runtimeId, itemStack) {        
        super.create(57, uniqueId, runtimeId)
        this.itemStack = itemStack

        return this
    }
}