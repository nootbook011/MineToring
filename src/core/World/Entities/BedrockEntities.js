import { BedrockEntity } from "#World/Entities/BedrockEntity"
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity"
import { BedrockPlayer } from "#World/Entities/BedrockPlayer"

/**
 * @typedef {BedrockEntity|BedrockPlayer|BedrockItemEntity} EntitiesType
 */

export class BedrockEntities {
    /** @type {Map<string, BedrockPlayer>} */
    players = new Map()
    /** @type {Map<string, EntitiesType>} */
    #byRuntime = new Map()
    /** @type {Map<string, EntitiesType>} */
    #byUnique = new Map()

    values() { return this.#byRuntime.values() }
    entires() { return this.#byRuntime.entries() }
    forEach(callBack) { return this.#byRuntime.forEach(callBack) }

    runtimeIds() { return this.#byRuntime.keys() }
    uniqueIds() { return this.#byUnique.keys() }
    usernames() { return this.players.keys() }
    get size() { return this.#byRuntime.size }

    /**
     * Adds an entity class to the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.
     * @param {EntitiesType} entity 
     * @throws TypeError - If `entity` parameter does not inherit `BedrockEntity`.
     */
    add(entity) {
        if (!(entity instanceof BedrockEntity)) throw new TypeError(`Expected BedrockEntity class, received: ${typeof entity}`)
        
        const { username, runtimeId, uniqueId } = entity
        if (entity instanceof BedrockPlayer) this.players.set(username, entity)
        this.#byRuntime.set(BigInt(runtimeId), entity)
        this.#byUnique.set(BigInt(uniqueId), entity)
    }

    getByUsername(username) { return this.players.get(username) }
    getByRuntimeId(runtimeId) { return this.#byRuntime.get(BigInt(runtimeId)) }
    getByUniqueId(uniqueId) { return this.#byUnique.get(BigInt(uniqueId)) }

    hasByUsername(username) { return this.players.has(username) }
    hasByRuntimeId(runtimeId) { return this.#byRuntime.has(BigInt(runtimeId)) }
    hasByUniqueId(uniqueId) { return this.#byUnique.has(BigInt(uniqueId)) }

    /**
     * Removes an entity class from the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.
     * @param {EntitiesType} entity 
     * @throws TypeError - If `entity` parameter does not inherit `BedrockEntity`.
     */
    delete(entity) {
        if (!(entity instanceof BedrockEntity)) throw new TypeError(`Expected BedrockEntity class, received: ${typeof entity}`)
        
        const { username, runtimeId, uniqueId } = entity
        if (entity instanceof BedrockPlayer) this.players.delete(username)
        this.#byRuntime.delete(BigInt(runtimeId))
        this.#byUnique.delete(BigInt(uniqueId))
        return true
    }

    clear() {
        this.players.clear()
        this.#byRuntime.clear()
        this.#byUnique.clear()
    }
}