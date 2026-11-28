import { nullEmitter, recurseUpdate } from "#extra/extraFunctions"
import { EventEmitter } from 'node:events'
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins"
import { BedrockRegistry } from "#Core/World/BedrockRegistry"
import { DIMENSIONS } from "#Core/Storage/constants"
import { Vector3, V3 } from "#Core/Storage/BedrockVectors"

export class BedrockEntity extends BedrockPlugins {
    events = new EventEmitter()
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry

    states = {}

    id = 26 // skeleton
    uniqueId = 0n
    runtimeId = 0n
    #dimension = 0
    #position = V3(0, 0, 0)
    #rotation = V3(0, 0, 0)
    #velocity = V3(0, 0, 0)
    headYaw = 0

    get type() { return this.metadata?.name }
    get metadata() { return this.registry.entities[this.id] }

    #terminate = false
    #valid = false
    get isValid() { return this.#valid }

    get pitch() { return this.#rotation.x }
    set pitch(val) { this.#rotation.x = val }

    get yaw() { return this.rotation.y }
    set yaw(val) { this.#rotation.y = val }

    get roll() { return this.rotation.z }
    set roll(val) { this.#rotation.z = val }

    get dimension() { return this.#dimension }
    set dimension(dimension) {
        if (typeof dimension === 'string') dimension = DIMENSIONS[dimension]
        if (typeof dimension !== 'number') throw new TypeError(`Expected number, received ${typeof dimension}`)

        const old = this.#dimension
        this.#dimension = dimension
        this.events.emit("dimension", dimension, old)
    }

    constructor(registryOrVersion) {
        super()
        if (!registryOrVersion) return
        if (typeof registryOrVersion == "string") this.init(registryOrVersion)
        else this.registry = registryOrVersion
    }
    init(version) {
        this.registry = new BedrockRegistry(version)
        return this
    }

    create(idOrType, uniqueId, runtimeId) {
        if (this.#terminate) throw new Error(
            `Entity ${this.runtimeId}|${this.uniqueId}|${this.type}(${this.id}) tried to create after despawn.`
        )
        if (!this.registry) throw new TypeError(`Initialize dependencies using .init() method first.`)

        if (typeof idOrType == "string") {
            const { id } = this.registry.entitiesByName[
                idOrType.startsWith('minecraft:') ? idOrType.slice(10) : idOrType
            ]
            if (id) this.id = id
        }
        else if (Number.isFinite(idOrType)) this.id = idOrType
        if (uniqueId) this.uniqueId = BigInt(uniqueId)
        if (runtimeId) this.runtimeId = BigInt(runtimeId)
        if (!this.isValid) this.#valid = true

        return this
    }

    despawn() {
        this.#valid = false
        this.#terminate = true
        this.events.emit('despawn')
        this.events.removeAllListeners()
        this.events = nullEmitter
    }

    updatePosition(x, y, z) {
        if (Vector3.update(this.#position, x, y, z)) this.events.emit('move', this.#position)
    }
    updateRotation(x, y, z) {
        if (Vector3.update(this.#rotation, x, y, z)) this.events.emit('rotate', this.#rotation)
    }

    get position() { return this.#position }
    set position(v3) { if (Vector3.isValid(v3)) this.updatePosition(v3.x, v3.y, v3.z); else throw new TypeError(`Expected V3 Object, received: ${typeof v3}`) }

    get rotation() { return this.#rotation }
    set rotation(v3) { if (Vector3.isValid(v3)) this.updateRotation(v3.x, v3.y, v3.z); else throw new TypeError(`Expected V3 Object, received: ${typeof v3}`) }

    get velocity() { return this.#velocity }
    set velocity(v3) {
        if (Vector3.isValid(v3)) {
            this.#velocity.x = v3.x
            this.#velocity.y = v3.y
            this.#velocity.z = v3.z
        }
        else throw new TypeError(`Expected V3 Object, received: ${typeof v3}`)
    }

    updateStates(statesInput) {
        recurseUpdate(this.states, statesInput)
        this.events.emit('states', this.states)
    }
}