import mcData from 'minecraft-data'
import { hasData, showValue } from '#extra/extraFunctions'
import { BedrockPlugins } from '#Core/Storage/BedrockPlugins'

/*
 * thanks prismarine-registry library for code reference 
*/

function buildIndexFromArray(array, fieldToIndex) {
    if (array === undefined) { return undefined }
    return array.reduce(function (index, element) {
        index[element[fieldToIndex]] = element
        return index
    }, {})
}

export class BedrockRegistry {
    blockStateIdsByRuntimeId = {}
    blockRuntimeIdsByStateIds = []

    blocksByRuntimeId = {}

    /**
     * Initializes the game data from `minecraft-data` and merges it into a class.
     * @param {string} bedrockVersion 
     * String of the game version.
     * 
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    constructor(bedrockVersion) {
        if (typeof bedrockVersion !== "string") throw new TypeError(`Expected string, received: ${showValue(bedrockVersion)}`)
        const staticData = mcData(`bedrock_${bedrockVersion}`)
        if (!staticData) throw new Error(`Do not have data for ${bedrockVersion}`)
        
        Object.assign(this, staticData)
    }

    /**
     * @template {keyof BedrockRegistryInstance} K
     * @template {BedrockRegistryInstance[K] extends Array<infer T> ? T : BedrockRegistryInstance[K][keyof BedrockRegistryInstance[K]]} T
     * @param {(value: T) => boolean} callBack
     * @param {K} field
     * @returns {Array<T>}
     */
    find(callBack, field) {
        const data = this[field]
        const result = []
        if (!data) return result

        if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) { if (callBack(data[i])) result.push(data[i]) }
        }
        else {
            for (const i in data) { if (callBack(data[i])) result.push(data[i]) }
        }

        return result
    }

    initBlocks(hashGenerator) {
        this.loadBlockRuntimeIds(hashGenerator)
        this.loadBlockShapes()
        this.loadBlockStates()
    }

    loadBlockRuntimeIds(hashGenerator) {
        for (let i = 0; i < this.blockStates.length; i++) {
            const rid = hashGenerator ? hashGenerator(this.blockStates[i].name, this.blockStates[i].states) : i

            this.blockStateIdsByRuntimeId[rid] = i
            this.blockRuntimeIdsByStateIds[i] = rid
            this.blocksByRuntimeId[rid] = this.blocksByStateId[i]
        }
    }

    loadBlockShapes() {
        const shapes = this.blockCollisionShapes
        if (!hasData(shapes)) return

        for (const block of this.blocksArray) {
            const shapesId = shapes.blocks[block.name]
            if (typeof shapesId == "number") return block.shapes = shapes.shapes[shapesId]

            block.shapes = shapes.shapes[shapesId[0]]
            block.stateShapes = []
            for (let i = 0; i < shapesId.length; i++) {
                block.stateShapes.push(shapes.shapes[shapesId[i]])
            }
        }
    }

    loadBlockStates() {
        const states = this.blockStates

        for (const block of this.blocksArray) {
            block.states = []
            for (let i = block.minStateId; i <= block.maxStateId; i++) {
                block.states.push({ runtimeId: this.blockRuntimeIdsByStateIds[i], states: states[i].states })
            }
        }
    }

    loadItemStates(itemStates) {
        const items = []
        for (const item of itemStates ?? []) {
            const name = item.name.slice(10)
            const itemData = this.itemsByName[name]
            const id = itemData?.id ?? item.runtime_id
            items.push({ ...itemData, name, runtimeId: item.runtime_id, id })
        }
        this.itemsArray = items
        this.items = buildIndexFromArray(this.itemsArray, 'id')
        this.itemsByName = buildIndexFromArray(this.itemsArray, 'name')
        this.itemsByRuntimeId = buildIndexFromArray(this.itemsArray, 'runtimeId')
    }

    writeItemStates() {
        const itemstates = []
        for (const item of this.itemsArray) {
            // Custom items with different namespaces can also be in the palette
            let [ns, name] = item.name.split(':')
            if (!name) {
                name = ns
                ns = 'minecraft'
            }

            itemstates.push({ name: `${ns}:${name}`, runtime_id: item.id, component_based: ns !== 'minecraft' })
        }

        return itemstates
    }

}

export class BedrockDependencies extends BedrockPlugins {
    /**
     * Register with game data from `minecraft-data`
     * @type {BedrockRegistry & import('minecraft-data').IndexedData}
     */
    registry

    /**
     * Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.
     * @param {BedrockRegistry|string} registryOrVersion 
     * A ready-made register or string of the game version.
     * 
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    constructor(registryOrVersion) {
        super()
        if (typeof registryOrVersion == "string") this.init(registryOrVersion)
        else if (registryOrVersion instanceof BedrockRegistry) this.registry = registryOrVersion
        else throw new TypeError(`Expected BedrockRegistry or string, received: ${showValue(registryOrVersion)}`)
    }

    /**
     * Initializes the `BedrockRegistry` class in `.registry` for the specified game version.
     * @param {string} version 
     * String of the game version.
     * 
     * **Important:** versions of the game **without their own protocol versions** are **not supported**.
     * Please specify the **exact version** in which the corresponding **protocol was added.**
     * - **Example:** `1.21.51` > `1.21.50` (Protocol **766**)
     */
    init(version) {
        this.registry = new BedrockRegistry(version)
        return this
    }

    /** provides the current version of `.registry` inside the class. */
    get version() { return this.registry.version.minecraftVersion }
}