import { BedrockDimension } from "#World/BedrockDimension"
import { BedrockPlayer } from "#World/Entities/BedrockPlayer"
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity"
import { BedrockDependencies } from "#World/BedrockRegistry"

import { BedrockEntities } from "#World/Entities/BedrockEntities"
import { EventEmitter } from 'node:events'
import { recurseUpdate } from "#extra/extraFunctions"
import { gameModes } from "#Core/Storage/constants"
import { V3 } from "#Core/Storage/BedrockVectors"

/**
 * @typedef {import("#World/Entities/BedrockEntities").EntitiesType} EntitiesType
 * @typedef {import("#World/BedrockDimension").dimensionIdsType} dimensionIdsType
 */

/**
 * BedrockWorld
 */
export class BedrockWorld extends BedrockDependencies {
    events = new EventEmitter()

    /**
     * An object containing the game world settings.
     * 
     * Default settings are applied after `.create()` method.
     * @type {{
          name?: string,
          difficulty?: number,
          hardcore?: boolean,
          seed?: string,
          generator?: number,
          defaultGamemode?: number,
          spawnpoint?: import("#Core/Storage/BedrockVectors").Vector3type,
        }}
     */
    settings = {}
    gamerules = {}
    experiments = {}

    /** 
     * An array containing the classes of known world dimensions. In vanilla, there are up to 3–4 dimensions. Dimension indexes correspond to their game IDs.
     * @type {Array<BedrockDimension>} 
     */
    dimensions = []
    /** Contains a map class that stores classes of known entities in the world. Provides access by the runtime and unique IDs of entities. Access to players is provided by username. */
    entities = new BedrockEntities()

    /** Returns a map of the players who are loaded into the world; the keys are the username of the corresponding player. */
    get players() { return this.entities.players }

    #time = 0
    #rain = false
    #thunder = false

    /** returns the current time in ticks since the world was created. */
    get time() { return this.#time }
    /** accepts any numeric value and emits the `time` event. */
    set time(value) {
        if (!Number.isFinite(value)) throw new TypeError(`Expected number, received: ${typeof value}`)
        this.#time = Math.trunc(value)
        this.events.emit('time', this.#time)
    }
    /** returns `true` if it is raining in the world; otherwise, `false`. */
    get rain() { return this.#rain }
    /** accepts a Boolean value and emits the `changeRain` event. */
    set rain(value) {
        this.#rain = Boolean(value)
        this.events.emit('changeRain', this.#rain)
    }
    /** returns `true` if there is a thunderstorm in the world; otherwise, `false`. */
    get thunder() { return this.#thunder }
    /** accepts a Boolean value and emits the `changeThunder` event. */
    set thunder(value) {
        this.#thunder = Boolean(value)
        this.events.emit('changeThunder', this.#thunder)
    }

    /**
     * Initializes the world's default settings and accepts custom settings.
     * 
     * Before calling this method, make sure the class registry has been initialized.
     * @param settings World settings that will be merged with the default settings.
     * @throws TypeError - If the registry has not been initialized at the time of execution. 
     */
    create(settings = {}) {
        if (!this.registry) throw new TypeError(`Initialize dependencies using .init() method first.`)

        this.settings = {
            name: "My World",
            difficulty: 0,
            hardcore: false,
            seed: "0",
            generator: 1,
            defaultGamemode: gameModes.survival,
            spawnpoint: V3(0, 0, 0),
        }
        this.updateSettings(settings)
        return this
    }

    /**
     * Merges the incoming object with the existing one. Emits the `experiments` event.
     * @param {Record<string, any>} experimentsInput 
     */
    updateExperiments(experimentsInput) {
        recurseUpdate(this.experiments, experimentsInput)
        this.events.emit('experiments', this.experiments)
    }
    /**
     * Merges the incoming object with the existing one. Emits the `gamerules` event.
     * @param {Record<string, any>} gamerulesInput 
     */
    updateGamerules(gamerulesInput) {
        recurseUpdate(this.gamerules, gamerulesInput)
        this.events.emit('gamerules', this.gamerules)
    }
    /**
     * Merges the incoming object with the existing one. Emits the `settings` event.
     * @param {Record<string, any>} settingsInput 
     */
    updateSettings(settingsInput) {
        recurseUpdate(this.settings, settingsInput)
        this.events.emit('settings', this.settings)
    }

    /**
     * Adds an entity class to the world and emits an event.
     * @param {EntitiesType} entity 
     * Class of the entity.
     * 
     * - If it a `BedrockPlayer` instance emit `newPlayer` event.
     * - If it a `BedrockItemEntity` instance emit `newItem` event.
     * - Otherwise emits the `newEntity` event. 
     */
    addEntity(entity) {
        this.entities.add(entity)

        if (entity instanceof BedrockPlayer) this.events.emit('newPlayer', entity)
        else if (entity instanceof BedrockItemEntity) this.events.emit('newItem', entity)
        this.events.emit('newEntity', entity)

        return entity
    }

    /**
     * Removes an entity from the world, calls its `.despawn` method, and emits the `entityDespawn` event.
     * @param {EntitiesType} entity 
     */
    despawnEntity(entity) {
        this.entities.delete(entity)
        entity.despawn()
        this.events.emit('entityDespawn', entity)
    }

    /**
     * Returns an entity by its RuntimeId in the world.
     * @param {*} runtimeId 
     */
    getEntityByRuntimeId(runtimeId) { return this.entities.getByRuntimeId(runtimeId) }
    /**
     * Returns an entity by its UniqueId in the world.
     * @param {*} uniqueId 
     */
    getEntityByUniqueId(uniqueId) { return this.entities.getByUniqueId(uniqueId) }
    getPlayer(username) { return this.entities.getByUsername(username) }

    /**
     * gets the dimension by its id, if the dimension does not exist, it will create a new one and return it.
     * @param {dimensionIdsType} id Dimension ID.
     */
    getOrCreateDimension(id) {
        return this.getDimension(id) ?? this.createDimension(id)
    }

    /**
     * Creates a new dimension with the specified ID. Emits the `dimensionCreate` event.
     * @param {dimensionIdsType} id Dimension ID.
     */
    createDimension(id) {
        const dim = new BedrockDimension(this.registry)
        dim.create(id)
        this.dimensions[id] = dim
        this.events.emit('dimensionCreate', dim)
        return dim
    }

    /**
     * Returns a dimension by ID.
     * @param {dimensionIdsType} id Dimension ID.
     * @returns {BedrockDimension|undefined}
     */
    getDimension(id) {
        return this.dimensions[id]
    }

    /**
     * Sets a dimension in the world under the given ID.
     * @param {dimensionIdsType} id Dimension ID.
     * @param {BedrockDimension} dimension 
     * @throws TypeError - If `dimension` is not an instance of, or does not inherit from, the `BedrockDimension` class.
     */
    setDimension(id, dimension) {
        if (!(dimension instanceof BedrockDimension)) throw new TypeError(`Expected BedrockDimension class, received: ${typeof dimension}`)
        return this.dimensions[id] = dimension
    }
}