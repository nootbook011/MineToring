import { BedrockEntity } from "#World/Entities/BedrockEntity";
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity";
import { BedrockPlayer } from "#World/Entities/BedrockPlayer";
export type EntitiesType = BedrockEntity | BedrockPlayer | BedrockItemEntity;
/**
 * @typedef {BedrockEntity|BedrockPlayer|BedrockItemEntity} EntitiesType
 */
export declare class BedrockEntities {
    #private;
    /** @type {Map<string, BedrockPlayer>} */
    players: Map<string, BedrockPlayer>;
    values(): MapIterator<EntitiesType>;
    entires(): MapIterator<[string, EntitiesType]>;
    forEach(callBack: any): void;
    runtimeIds(): MapIterator<string>;
    uniqueIds(): MapIterator<string>;
    usernames(): MapIterator<string>;
    get size(): number;
    /**
     *
     * @param {EntitiesType} entity
     */
    add(entity: EntitiesType): void;
    getByUsername(username: any): BedrockPlayer;
    getByRuntimeId(runtimeId: any): EntitiesType;
    getByUniqueId(uniqueId: any): EntitiesType;
    hasByUsername(username: any): boolean;
    hasByRuntimeId(runtimeId: any): boolean;
    hasByUniqueId(uniqueId: any): boolean;
    /**
     *
     * @param {EntitiesType} entity
     */
    delete(entity: EntitiesType): boolean;
    clear(): void;
}
//# sourceMappingURL=BedrockEntities.d.ts.map