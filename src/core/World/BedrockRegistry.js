import mcData from 'minecraft-data'
import { hasData } from '#extra/extraFunctions'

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

/**
 * @typedef {import('minecraft-data').IndexedData} IndexedData
 */

/**
 * @typedef {BedrockRegistry & IndexedData} BedrockRegistryInstance
 */

export class BedrockRegistry {
    blockStateIdsByRuntimeId = {}
    blockRuntimeIdsByStateIds = []

    blocksByRuntimeId = {}

    constructor(bedrockVersion) {
        const staticData = mcData(`bedrock_${bedrockVersion}`)
        if (!staticData) throw new Error('Do not have data for ' + bedrockVersion)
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