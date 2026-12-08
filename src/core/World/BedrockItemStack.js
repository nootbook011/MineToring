import { hasData } from "#extra/extraFunctions"
import { BedrockDependencies } from "#Core/World/BedrockRegistry"

export class BedrockItemStack extends BedrockDependencies {
    id = undefined
    networkId = 0
    count = 0
    meta = 0
    stackId = 0
    blockRuntimeId = 0
    nbt = {}
    nbtVersion = 10
    canPlaceOn = []
    canDestroy = []

    get name() { return this.metadata?.name ?? `unknown:${this.networkId}` }
    get metadata() { return this.registry?.items[this.id] ?? this.registry?.itemsByRuntimeId?.[this.networkId] ?? this.registry?.itemsByNetworkId?.[this.networkId] }
    get runtimeId() { return this.networkId }
    get isEmpty() { return !this.networkId || this.count <= 0 }
    get stackSize() { return this.metadata?.stackSize ?? 64 }

    static copyFrom(itemStack) {
        const newItemStack = new BedrockItemStack(itemStack.registry)
        newItemStack.id = itemStack.id
        newItemStack.networkId = itemStack.networkId
        newItemStack.count = itemStack.count
        newItemStack.meta = itemStack.meta
        newItemStack.stackId = itemStack.stackId
        newItemStack.blockRuntimeId = itemStack.blockRuntimeId
        newItemStack.nbt = structuredClone(itemStack.nbt)
        newItemStack.nbtVersion = itemStack.nbtVersion
        newItemStack.canPlaceOn = [...itemStack.canPlaceOn]
        newItemStack.canDestroy = [...itemStack.canDestroy]

        return newItemStack
    }

    static fromNetwork(registry, item) {
        const stack = new BedrockItemStack(registry)
        const networkId = item?.network_id ?? 0
        const itemData = registry.itemsByRuntimeId?.[networkId]

        stack.networkId = networkId
        stack.id = itemData?.id
        stack.count = item?.count ?? 0
        stack.meta = item?.metadata ?? 0
        stack.stackId = item?.has_stack_id ? (item.stack_id ?? 0) : 0
        stack.blockRuntimeId = item?.block_runtime_id ?? 0

        const extra = item?.extra
        const nbt = extra?.nbt
        if (nbt?.nbt !== undefined) {
            stack.nbt = nbt.nbt
            stack.nbtVersion = nbt.version ?? 10
        } else if (nbt !== undefined) {
            stack.nbt = nbt
        }
        stack.canPlaceOn = [...(extra?.can_place_on ?? [])]
        stack.canDestroy = [...(extra?.can_destroy ?? [])]

        return stack
    }

    create(id, count, nbt, isRuntime = false) {
        if (!this.registry) throw new TypeError(`Initialize dependencies using .init() method first.`)

        const itemData = this.#resolveItem(id, isRuntime)
        if (itemData) {
            this.id = itemData.id
            this.networkId = itemData.runtimeId ?? itemData.networkId ?? id
        } else {
            this.networkId = id
        }

        this.count = count ?? 0
        if (hasData(nbt)) this.nbt = nbt

        return this
    }

    toNetwork(options = {}) {
        const includeStackId = options.includeStackId ?? true
        if (!this.networkId) return { network_id: 0 }

        const packet = {
            network_id: this.networkId,
            count: this.count,
            metadata: this.meta,
            has_stack_id: includeStackId && this.stackId ? 1 : 0,
        }
        if (packet.has_stack_id) packet.stack_id = this.stackId
        packet.block_runtime_id = this.blockRuntimeId

        const hasNbt = this.nbt && (this.nbt.type !== undefined || Object.keys(this.nbt).length > 0)
        packet.extra = {
            has_nbt: hasNbt ? 65535 : 0,
            can_place_on: [...this.canPlaceOn],
            can_destroy: [...this.canDestroy],
        }
        if (hasNbt) packet.extra.nbt = { version: this.nbtVersion, nbt: this.nbt }
        if (this.name === 'shield') packet.extra.blocking_tick = 0

        return packet
    }

    #resolveItem(id, isRuntime) {
        if (typeof id === 'string') {
            const name = id.startsWith('minecraft:') ? id.slice(10) : id
            return this.registry.itemsByName?.[name] ?? this.registry.itemsByName?.[id]
        }
        if (isRuntime) return this.registry.itemsByRuntimeId?.[id]
        return this.registry.items?.[id] ?? this.registry.itemsByRuntimeId?.[id]
    }
}