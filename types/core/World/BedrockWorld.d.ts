import { BedrockDimension } from "#World/BedrockDimension";
import { BedrockPlayer } from "#World/Entities/BedrockPlayer";
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import { BedrockEntities } from "#World/Entities/BedrockEntities";
import { EventEmitter } from 'node:events';
export declare class BedrockWorld extends BedrockPlugins {
    #private;
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    events: EventEmitter<any>;
    settings: {};
    gamerules: {};
    experiments: {};
    /** @type {Array<BedrockDimension>} */
    dimensions: Array<BedrockDimension>;
    entities: BedrockEntities;
    get version(): string;
    get players(): Map<string, BedrockPlayer>;
    get time(): number;
    set time(value: number);
    get rain(): boolean;
    set rain(value: boolean);
    get thunder(): boolean;
    set thunder(value: boolean);
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(settings?: {}): this;
    updateExperiments(experimentsInput: any): void;
    updateGamerules(gamerulesInput: any): void;
    updateSettings(settingsInput: any): void;
    /**
     *
     * @param {*} entity
     * @returns
     */
    addEntity(entity: any): any;
    despawnEntity(entity: any): void;
    getEntityByRuntimeId(runtimeId: any): import("#World/Entities/BedrockEntities").EntitiesType;
    getEntityByUniqueId(uniqueId: any): import("#World/Entities/BedrockEntities").EntitiesType;
    getPlayer(username: any): BedrockPlayer;
    /**
     * gets the dimension by its id, if the dimension does not exist, it will create a new one and return it.
     * @param {number} id 0 - overworld, 1 - nether, 2 - the end
     */
    getOrCreateDimension(id: number): BedrockDimension;
    /**
     *
     * @param {number} id
     */
    createDimension(id: number): BedrockDimension;
    /**
     *
     * @param {number} id 0 - overworld, 1 - nether, 2 - the end
     * @returns {BedrockDimension|undefined}
     */
    getDimension(id: number): BedrockDimension | undefined;
    /**
     *
     * @param {number} id
     * @param {BedrockDimension} dimension
     * @returns
     */
    setDimension(id: number, dimension: BedrockDimension): BedrockDimension;
}
//# sourceMappingURL=BedrockWorld.d.ts.map