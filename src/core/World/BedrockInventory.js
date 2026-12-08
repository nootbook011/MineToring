import { EventEmitter } from 'node:events'
import { BedrockDependencies } from '#Core/World/BedrockRegistry'
import { BedrockItemStack } from '#Core/World/BedrockItemStack'

export const inventoryWindowIds = Object.freeze({
    inventory: 0,
    first: 1,
    last: 100,
    offhand: 119,
    armor: 120,
    creative: 121,
    hotbar: 122,
    fixed_inventory: 123,
    ui: 124,
    none: -1,
})

function normalizeItemName(name) {
    return typeof name === 'string' && name.startsWith('minecraft:') ? name.slice(10) : name
}

export class BedrockInventory extends BedrockDependencies {
    events = new EventEmitter()

    id = 0
    type = 'inventory'
    requestContainerId = 'inventory'
    owner = undefined

    slots = []
    properties = new Map()

    constructor(registryOrVersion, options = {}) {
        super(registryOrVersion)
        if (typeof registryOrVersion === 'string') this.init(registryOrVersion)
        this.create(options)
    }

    get size() { return this.slots.length }
    get isEmpty() { return !this.slots.some(Boolean) }
    get items() { return this.slots.filter(Boolean) }

    create(options = {}) {
        if (options.id !== undefined) this.id = options.id
        if (options.type !== undefined) this.type = options.type
        if (options.requestContainerId !== undefined) this.requestContainerId = options.requestContainerId
        if (options.owner !== undefined) this.owner = options.owner
        if (options.size !== undefined) this.resize(options.size)
        return this
    }

    resize(size) {
        if (!Number.isInteger(size) || size < 0) throw new TypeError(`Expected non-negative integer, received: ${size}`)
        this.slots.length = size
        this.events.emit('resize', size)
        return this
    }

    #validateSlot(slot) {
        if (!Number.isInteger(slot) || slot < 0 || slot >= this.slots.length) {
            throw new RangeError(`Slot ${slot} is outside inventory ${this.id} (size ${this.slots.length})`)
        }
    }

    getItem(slot) {
        this.#validateSlot(slot)
        return this.slots[slot]
    }

    setItem(slot, item, options = {}) {
        this.#validateSlot(slot)
        if (item !== undefined && item !== null && !(item instanceof BedrockItemStack)) {
            throw new TypeError(`Expected BedrockItemStack, received: ${typeof item}`)
        }

        const oldItem = this.slots[slot]
        const newItem = item ?? undefined
        this.slots[slot] = newItem
        if (!options.silent) this.events.emit('slotChange', slot, newItem, oldItem, this)
        return newItem
    }

    setItems(items = [], options = {}) {
        const size = Math.max(this.slots.length, items.length)
        this.resize(size)
        for (let slot = 0; slot < size; slot++) this.setItem(slot, items[slot], { silent: true })
        if (!options.silent) this.events.emit('contentChange', this)
        return this
    }

    clear(options = {}) {
        for (let slot = 0; slot < this.slots.length; slot++) this.setItem(slot, undefined, { silent: true })
        if (!options.silent) this.events.emit('contentChange', this)
        return this
    }

    find(predicate) {
        if (typeof predicate !== 'function') throw new TypeError(`Expected function, received: ${typeof predicate}`)
        for (let slot = 0; slot < this.slots.length; slot++) {
            const item = this.slots[slot]
            if (item && predicate(item, slot)) return { slot, item }
        }
        return undefined
    }

    findAll(predicate) {
        if (typeof predicate !== 'function') throw new TypeError(`Expected function, received: ${typeof predicate}`)
        const result = []
        for (let slot = 0; slot < this.slots.length; slot++) {
            const item = this.slots[slot]
            if (item && predicate(item, slot)) result.push({ slot, item })
        }
        return result
    }

    findByName(name) {
        return this.find(item => item.name === normalizeItemName(name))
    }

    count(name) {
        const normalized = normalizeItemName(name)
        let count = 0
        for (const item of this.items) if (item.name === normalized) count += item.count
        return count
    }

    contains(name, count = 1) {
        return this.count(name) >= count
    }

    swapSlots(firstSlot, secondSlot) {
        this.#validateSlot(firstSlot)
        this.#validateSlot(secondSlot)
        const firstItem = this.slots[firstSlot]
        const secondItem = this.slots[secondSlot]
        this.setItem(firstSlot, secondItem)
        this.setItem(secondSlot, firstItem)
        return this
    }
}