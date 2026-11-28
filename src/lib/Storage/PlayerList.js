import { BedrockPlayer } from "#World/Entities/BedrockPlayer"

export class PlayerList {
    /** @type {Map<string, BedrockPlayer>} */
    #byName = new Map()
    /** @type {Map<string, BedrockPlayer>} */
    #byUUID = new Map()
    /** @type {Map<string, BedrockPlayer>} */
    #byUnique = new Map()

    values() { return this.#byName.values() }
    entires() { return this.#byName.entries() }
    forEach(callBack) { return this.#byName.forEach(callBack) }
    
    get usernames() { return this.#byName.keys() }
    get uniqueIds() { return this.#byUnique.keys() }
    get uuids() { return this.#byUUID.keys() }
    get size() { return this.#byName.size }

    add(player) {
        if (!(player instanceof BedrockPlayer)) throw new TypeError(`Expected BedrockPlayer class, received: ${typeof player}`)
        
        const { username, uuid, uniqueId } = player
        this.#byName.set(username, player)
        if (uniqueId) this.#byUnique.set(BigInt(uniqueId), player)
        if (uuid) this.#byUUID.set(uuid, player)
    }

    getByUsername(username) { return this.#byName.get(username) }
    getByUniqueId(uniqueId) { return this.#byUnique.get(BigInt(uniqueId)) }
    getByUUID(uuid) { return this.#byUUID.get(uuid) }

    hasByUsername(username) { return this.#byName.has(username) }
    hasByUniqueId(uniqueId) { return this.#byUnique.has(BigInt(uniqueId)) }
    hasByUUID(uuid) { return this.#byUUID.has(uuid) }

    delete(player) {
        if (!(player instanceof BedrockPlayer)) throw new TypeError(`Expected BedrockPlayer class, received: ${typeof player}`)

        this.#byName.delete(player.username)
        this.#byUnique.delete(BigInt(player.uniqueId))
        this.#byUUID.delete(player.uuid)
        return true
    }

    clear() {
        this.#byName.clear()
        this.#byUnique.clear()
        this.#byUUID.clear()
    }
}