/**
 * @typedef {import("#World/Entities/BedrockEntities").EntitiesType} EntitiesType
 * @typedef {import("#World/BedrockDimension").dimensionIdsType} dimensionIdsType
 */
/**
 * BedrockWorld
 */
export class BedrockWorld extends BedrockDependencies {
    events: EventEmitter<any>;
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
    settings: {
        name?: string;
        difficulty?: number;
        hardcore?: boolean;
        seed?: string;
        generator?: number;
        defaultGamemode?: number;
        spawnpoint?: import("#Core/Storage/BedrockVectors").Vector3type;
    };
    gamerules: {};
    experiments: {};
    /**
     * An array containing the classes of known world dimensions. In vanilla, there are up to 3–4 dimensions. Dimension indexes correspond to their game IDs.
     * @type {Array<BedrockDimension>}
     */
    dimensions: Array<BedrockDimension>;
    /** Contains a map class that stores classes of known entities in the world. Provides access by the runtime and unique IDs of entities. Access to players is provided by username. */
    entities: BedrockEntities;
    /** Returns a map of the players who are loaded into the world; the keys are the username of the corresponding player. */
    get players(): Map<string, BedrockPlayer>;
    /** accepts any numeric value and emits the `time` event. */
    set time(value: number);
    /** returns the current time in ticks since the world was created. */
    get time(): number;
    /** accepts a Boolean value and emits the `changeRain` event. */
    set rain(value: boolean);
    /** returns `true` if it is raining in the world; otherwise, `false`. */
    get rain(): boolean;
    /** accepts a Boolean value and emits the `changeThunder` event. */
    set thunder(value: boolean);
    /** returns `true` if there is a thunderstorm in the world; otherwise, `false`. */
    get thunder(): boolean;
    /**
     * Initializes the world's default settings and accepts custom settings.
     *
     * Before calling this method, make sure the class registry has been initialized.
     * @param settings World settings that will be merged with the default settings.
     * @throws TypeError - If the registry has not been initialized at the time of execution.
     */
    create(settings?: {}): this;
    /**
     * Merges the incoming object with the existing one. Emits the `experiments` event.
     * @param {Record<string, any>} experimentsInput
     */
    updateExperiments(experimentsInput: Record<string, any>): void;
    /**
     * Merges the incoming object with the existing one. Emits the `gamerules` event.
     * @param {Record<string, any>} gamerulesInput
     */
    updateGamerules(gamerulesInput: Record<string, any>): void;
    /**
     * Merges the incoming object with the existing one. Emits the `settings` event.
     * @param {Record<string, any>} settingsInput
     */
    updateSettings(settingsInput: Record<string, any>): void;
    /**
     * Adds an entity class to the world and emits an event.
     * @param {EntitiesType} entity
     * Class of the entity.
     *
     * - If it a `BedrockPlayer` instance emit `newPlayer` event.
     * - If it a `BedrockItemEntity` instance emit `newItem` event.
     * - Otherwise emits the `newEntity` event.
     */
    addEntity(entity: EntitiesType): import("#World/Entities/BedrockEntities").EntitiesType;
    /**
     * Removes an entity from the world, calls its `.despawn` method, and emits the `entityDespawn` event.
     * @param {EntitiesType} entity
     */
    despawnEntity(entity: EntitiesType): void;
    /**
     * Returns an entity by its RuntimeId in the world.
     * @param {*} runtimeId
     */
    getEntityByRuntimeId(runtimeId: any): import("#World/Entities/BedrockEntities").EntitiesType;
    /**
     * Returns an entity by its UniqueId in the world.
     * @param {*} uniqueId
     */
    getEntityByUniqueId(uniqueId: any): import("#World/Entities/BedrockEntities").EntitiesType;
    getPlayer(username: any): BedrockPlayer;
    /**
     * gets the dimension by its id, if the dimension does not exist, it will create a new one and return it.
     * @param {dimensionIdsType} id Dimension ID.
     */
    getOrCreateDimension(id: dimensionIdsType): BedrockDimension;
    /**
     * Creates a new dimension with the specified ID. Emits the `dimensionCreate` event.
     * @param {dimensionIdsType} id Dimension ID.
     */
    createDimension(id: dimensionIdsType): BedrockDimension;
    /**
     * Returns a dimension by ID.
     * @param {dimensionIdsType} id Dimension ID.
     * @returns {BedrockDimension|undefined}
     */
    getDimension(id: dimensionIdsType): BedrockDimension | undefined;
    /**
     * Sets a dimension in the world under the given ID.
     * @param {dimensionIdsType} id Dimension ID.
     * @param {BedrockDimension} dimension
     * @throws TypeError - If `dimension` is not an instance of, or does not inherit from, the `BedrockDimension` class.
     */
    setDimension(id: dimensionIdsType, dimension: BedrockDimension): BedrockDimension;
    #private;
}
export type EntitiesType = import("#World/Entities/BedrockEntities").EntitiesType;
export type dimensionIdsType = import("#World/BedrockDimension").dimensionIdsType;
import { BedrockDependencies } from "#World/BedrockRegistry";
import { EventEmitter } from 'node:events';
import { BedrockDimension } from "#World/BedrockDimension";
import { BedrockEntities } from "#World/Entities/BedrockEntities";
import { BedrockPlayer } from "#World/Entities/BedrockPlayer";
//# sourceMappingURL=BedrockWorld.d.ts.map