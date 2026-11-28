import { Vector3, V3 } from "#Core/Storage/BedrockVectors";
import { GAMEMODES, PERMISSION_LEVELS } from "#Core/Storage/constants";
import { recurseUpdate } from "#extra/extraFunctions";
import { BedrockEntity } from "./BedrockEntity.js";

export class BedrockPlayer extends BedrockEntity {
    id = 56 // player
    username = "Steve"
    uuid = ""
    #gamemode = 0
    #permission = 0

    #cameraOrientation = V3(0, 0, 0)

    abilities = {}

    #loaded = false
    get isLoaded() { return this.#loaded }

    create(username, uniqueId, uuid, runtimeId) {
        super.create(undefined, uniqueId, runtimeId)
        if (username) this.username = username
        if (uuid) this.uuid = uuid
        if (!this.isLoaded) this.#loaded = true

        return this
    }

    despawn() {
        this.#loaded = false
        this.events.emit('despawn')
    }
    leave() {
        this.#loaded = false
        this.events.emit('leave')
        super.despawn()
    }

    get permission() { return this.#permission }
    set permission(permission) {
        if (typeof permission === 'string') permission = PERMISSION_LEVELS[permission]
        if (typeof permission !== 'number') throw new TypeError(`Expected number, received ${typeof permission}`)

        const old = this.#gamemode
        this.#permission = permission
        this.events.emit("permission", permission, old)
    }

    get gamemode() { return this.#gamemode }
    set gamemode(gamemode) {
        if (typeof gamemode === 'string') gamemode = GAMEMODES[gamemode]
        if (typeof gamemode !== 'number') throw new TypeError(`Expected number, received ${typeof gamemode}`)

        const old = this.#gamemode
        this.#gamemode = gamemode
        this.events.emit("gamemode", gamemode, old)
    }

    get camera() { return this.#cameraOrientation }
    set camera(v3) {
        if (Vector3.isValid(v3)) {
            this.#cameraOrientation.x = v3.x
            this.#cameraOrientation.y = v3.y
            this.#cameraOrientation.z = v3.z
        }
        else throw new TypeError(`Expected V3 Object, received: ${typeof v3}`)
    }

    updateAbilities(abilitiesInput) {
        recurseUpdate(this.abilities, abilitiesInput)
        this.events.emit('abilities', this.abilities)
    }
}