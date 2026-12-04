/**
 * @typedef {BedrockEntity|BedrockPlayer|BedrockItemEntity} EntitiesType
 */
export class BedrockEntities {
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
     * Adds an entity class to the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.
     * @param {EntitiesType} entity
     * @throws TypeError - If `entity` parameter does not inherit `BedrockEntity`.
     */
    add(entity: EntitiesType): void;
    getByUsername(username: any): BedrockPlayer;
    getByRuntimeId(runtimeId: any): EntitiesType;
    getByUniqueId(uniqueId: any): EntitiesType;
    hasByUsername(username: any): boolean;
    hasByRuntimeId(runtimeId: any): boolean;
    hasByUniqueId(uniqueId: any): boolean;
    /**
     * Removes an entity class from the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.
     * @param {EntitiesType} entity
     * @throws TypeError - If `entity` parameter does not inherit `BedrockEntity`.
     */
    delete(entity: EntitiesType): boolean;
    clear(): void;
    #private;
}
export type EntitiesType = BedrockEntity | BedrockPlayer | BedrockItemEntity;
import { BedrockPlayer } from "#World/Entities/BedrockPlayer";
import { BedrockEntity } from "#World/Entities/BedrockEntity";
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity";
//# sourceMappingURL=BedrockEntities.d.ts.map