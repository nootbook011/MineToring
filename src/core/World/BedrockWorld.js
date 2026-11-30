import { BedrockDimension } from "#World/BedrockDimension"
import { BedrockPlayer } from "#World/Entities/BedrockPlayer"
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity"
import { BedrockRegistry } from "#World/BedrockRegistry"

import { BedrockPlugins } from "#Core/Storage/BedrockPlugins"
import { BedrockEntities } from "#World/Entities/BedrockEntities"
import { EventEmitter } from 'node:events'
import { recurseUpdate } from "#extra/extraFunctions"
import { GAMEMODES } from "#Core/Storage/constants"
import { V3 } from "#Core/Storage/BedrockVectors"

export class BedrockWorld extends BedrockPlugins {
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry
    events = new EventEmitter()

    settings = {}
    gamerules = {}
    experiments = {}
    /** @type {Array<BedrockDimension>} */
    dimensions = []
    entities = new BedrockEntities()

    get version() { return this.registry.version.minecraftVersion }
    get players() { return this.entities.players }

    #time = 0
    #rain = false
    #thunder = false

    get time() { return this.#time }
    set time(value) {
        if (!Number.isFinite(value)) throw new TypeError(`Expected number, received: ${typeof value}`)
        this.#time = Math.trunc(value)
        this.events.emit('time', this.#time)
    }
    get rain() { return this.#rain }
    set rain(value) {
        this.#rain = Boolean(value)
        this.events.emit('changeRain', this.#rain)
    }
    get thunder() { return this.#thunder }
    set thunder(value) {
        this.#thunder = Boolean(value)
        this.events.emit('changeThunder', this.#thunder)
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

    create(settings = {}) {
        if (!this.registry) throw new TypeError(`Initialize dependencies using .init() method first.`)

        this.settings = {
            name: "My World",
            difficulty: 0,
            hardcore: false,
            seed: "0",
            generator: 1,
            defaultGamemode: GAMEMODES.survival,
            spawnpoint: V3(0, 0, 0),
        }
        this.updateSettings(settings)
        return this
    }

    updateExperiments(experimentsInput) {
        recurseUpdate(this.experiments, experimentsInput)
        this.events.emit('experiments', this.experiments)
    }
    updateGamerules(gamerulesInput) {
        recurseUpdate(this.gamerules, gamerulesInput)
        this.events.emit('gamerules', this.gamerules)
    }
    updateSettings(settingsInput) {
        recurseUpdate(this.settings, settingsInput)
        this.events.emit('settings', this.settings)
    }

    /**
     * 
     * @param {*} entity 
     * @returns 
     */
    addEntity(entity) {
        this.entities.add(entity)

        if (entity instanceof BedrockPlayer) this.events.emit('newPlayer', entity)
        else if (entity instanceof BedrockItemEntity) this.events.emit('newItem', entity)
        this.events.emit('newEntity', entity)

        return entity
    }
    despawnEntity(entity) {
        this.entities.delete(entity)
        entity.despawn()
        this.events.emit('entityDespawn', entity)
    }

    getEntityByRuntimeId(runtimeId) { return this.entities.getByRuntimeId(runtimeId) }
    getEntityByUniqueId(uniqueId) { return this.entities.getByUniqueId(uniqueId) }
    getPlayer(username) { return this.entities.getByUsername(username) }

    /**
     * gets the dimension by its id, if the dimension does not exist, it will create a new one and return it.
     * @param {number} id 0 - overworld, 1 - nether, 2 - the end
     */
    getOrCreateDimension(id) {
        return this.getDimension(id) ?? this.createDimension(id)
    }

    /**
     * 
     * @param {number} id 
     */
    createDimension(id) {
        const dim = new BedrockDimension(this.registry)
        dim.create(id)
        this.dimensions[id] = dim
        this.events.emit('dimensionCreate', dim)
        return dim
    }

    /**
     * 
     * @param {number} id 0 - overworld, 1 - nether, 2 - the end
     * @returns {BedrockDimension|undefined}
     */
    getDimension(id) {
        return this.dimensions[id]
    }

    /**
     * 
     * @param {number} id 
     * @param {BedrockDimension} dimension 
     * @returns 
     */
    setDimension(id, dimension) {
        if (!(dimension instanceof BedrockDimension)) throw new TypeError(`Expected BedrockDimension class, received: ${typeof dimension}`)
        return this.dimensions[id] = dimension
    }
}