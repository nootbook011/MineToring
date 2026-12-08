import { EventEmitter } from 'node:events'
import { BaseModule } from '#lib/Client/Modules/BaseModule'
import { BedrockInventory, inventoryWindowIds } from '#Core/World/BedrockInventory'
import { BedrockItemStack } from '#Core/World/BedrockItemStack'
import { BedrockNBT } from '#Core/Storage/BedrockNBT'

const FULL_CONTAINER_NAME_PROTOCOL = 712
const INTERACT_HAS_POSITION_PROTOCOL = 898

export class InventoryModule extends BaseModule {
    static name = 'inventory'

    events = new EventEmitter()

    player
    offhand
    armor
    containers = new Map()
    current = undefined

    selectedSlot = 0
    #nextRequestId = -1
    #pendingRequests = new Map()

    constructor(bot) {
        super(bot)

        this.player = this.#registerInventory(new BedrockInventory(bot.registry, {
            id: inventoryWindowIds.inventory,
            type: 'inventory',
            requestContainerId: 'hotbar_and_inventory',
            size: 36,
        }))
        this.offhand = this.#registerInventory(new BedrockInventory(bot.registry, {
            id: inventoryWindowIds.offhand,
            type: 'offhand',
            requestContainerId: 'offhand',
            size: 1,
        }))
        this.armor = this.#registerInventory(new BedrockInventory(bot.registry, {
            id: inventoryWindowIds.armor,
            type: 'armor',
            requestContainerId: 'armor',
            size: 4,
        }))
    }

    injector(bot) {
        bot.inventory = this

        bot.packets.on('inventory_content', packet => this.handleInventoryContent(packet))
        bot.packets.on('inventory_slot', packet => this.handleInventorySlot(packet))
        bot.packets.on('container_open', packet => this.handleContainerOpen(packet))
        bot.packets.on('container_close', packet => this.handleContainerClose(packet))
        bot.packets.on('container_set_data', packet => this.handleContainerSetData(packet))
        bot.packets.on('inventory_transaction', packet => this.handleInventoryTransaction(packet))
        bot.packets.on('item_stack_response', packet => this.handleItemStackResponse(packet))
        bot.packets.on('mob_equipment', packet => this.handleMobEquipment(packet))
        bot.packets.on('player_hotbar', packet => this.handlePlayerHotbar(packet))

        bot.events.on('status', () => {
            if (bot.player) bot.player.inventory = this.player
        })
    }

    get heldItem() {
        return this.player.slots[this.selectedSlot]
    }

    get protocolVersion() {
        return this.bot.registry?.version?.version ?? 0
    }

    #protocolAtLeast(version) {
        return this.protocolVersion >= version
    }

    #registerInventory(inventory) {
        inventory.events.on('slotChange', (slot, item, oldItem) => {
            this.#emit('inventorySlotChange', slot, item, oldItem, inventory)
        })
        inventory.events.on('contentChange', inventory => {
            this.#emit('inventoryContentChange', inventory)
        })
        return inventory
    }

    #emit(event, ...args) {
        this.events.emit(event, ...args)
        this.bot.events.emit(event, ...args)
    }

    #normalizeWindowId(windowId) {
        if (typeof windowId === 'number') return windowId
        if (typeof windowId !== 'string') return windowId
        if (windowId in inventoryWindowIds) return inventoryWindowIds[windowId]
        return windowId
    }

    #resolveInventory(windowId, container) {
        const containerId = typeof container === 'string' ? container : container?.container_id
        if (containerId) {
            switch (containerId) {
                case 'hotbar':
                case 'inventory':
                case 'hotbar_and_inventory':
                    return this.player
                case 'offhand':
                    return this.offhand
                case 'armor':
                    return this.armor
                case 'container': {
                    const dynamicId = typeof container === 'object' ? container.dynamic_container_id : undefined
                    if (dynamicId !== undefined && dynamicId !== null) return this.containers.get(dynamicId) ?? this.current
                    return undefined
                }
            }
        }

        const id = this.#normalizeWindowId(windowId)
        if (id === inventoryWindowIds.inventory) return this.player
        if (id === inventoryWindowIds.offhand) return this.offhand
        if (id === inventoryWindowIds.armor) return this.armor
        if (id === inventoryWindowIds.ui) return this.current
        return this.containers.get(id) ?? this.current
    }

    #toItemStack(item) {
        if (!item?.network_id) return undefined
        return BedrockItemStack.fromNetwork(this.bot.registry, item)
    }

    handleInventoryContent(packet) {
        const inventory = this.#resolveInventory(packet.window_id, packet.container)
        if (!inventory) {
            this.bot.log('inventory', `handleInventoryContent: no inventory for window_id=${packet.window_id} container=${JSON.stringify(packet.container)}`, 2)
            return
        }

        const items = (packet.input ?? []).map(item => this.#toItemStack(item))
        this.bot.log('inventory', `handleInventoryContent: inv=${inventory.id} size=${inventory.size} items=${items.length}`, 1)
        if (inventory.size === 0 && items.length > 0) {
            this.bot.log('inventory', `Resizing inventory ${inventory.id} from 0 to ${items.length}`, 1)
            inventory.resize(items.length)
        }
        if (items.length > inventory.size) {
            this.bot.log('protocol', `Truncating inventory_content for ${inventory.id}: received ${items.length} slots, inventory size ${inventory.size}`, 2)
            items.length = inventory.size
        }
        inventory.setItems(items)
        this.#updateHeldItem()
    }

    handleInventorySlot(packet) {
        const inventory = this.#resolveInventory(packet.window_id, packet.container)
        if (!inventory) return

        const slot = packet.slot
        if (slot < 0 || slot >= inventory.size) {
            this.bot.log('protocol', `Ignoring inventory_slot for ${inventory.id} with out-of-bounds slot ${slot} (size ${inventory.size})`, 2)
            return
        }
        inventory.setItem(slot, this.#toItemStack(packet.item))
        this.#updateHeldItem()
    }

    handleContainerOpen(packet) {
        const id = this.#normalizeWindowId(packet.window_id)
        let inventory = this.containers.get(id)
        const owner = this.#resolveContainerOwner(packet)

        if (!inventory) {
            inventory = this.#registerInventory(new BedrockInventory(this.bot.registry, {
                id,
                type: packet.window_type,
                requestContainerId: 'container',
                owner,
                size: 0,
            }))
            this.containers.set(id, inventory)
        } else {
            inventory.owner = owner
            inventory.type = packet.window_type
        }

        if (owner) owner.inventory = inventory
        this.current = inventory
        this.#emit('inventoryOpen', inventory)
    }

    handleContainerClose(packet) {
        const id = this.#normalizeWindowId(packet.window_id)
        const inventory = this.containers.get(id) ?? (this.current?.id === id ? this.current : undefined)

        if (packet.server && inventory) {
            this.bot.packets.write('container_close', {
                window_id: id,
                window_type: inventory.type,
                server: false,
            })
        }

        if (inventory && this.current?.id === inventory.id) this.current = undefined
        if (inventory) this.containers.delete(id)
        if (inventory) this.#emit('inventoryClose', inventory)
    }

    handleContainerSetData(packet) {
        const inventory = this.#resolveInventory(packet.window_id)
        if (!inventory) return

        inventory.properties.set(packet.property, packet.value)
        this.#emit('inventoryPropertyChange', packet.property, packet.value, inventory)
    }

    handleInventoryTransaction(packet) {
        const transaction = packet.transaction
        for (const action of transaction?.actions ?? []) {
            if (action.source_type !== 'container') continue

            const windowId = action.inventory_id ?? action.window_id
            const inventory = this.#resolveInventory(windowId)
            if (!inventory) continue

            inventory.setItem(action.slot, this.#toItemStack(action.new_item))
        }
        this.#updateHeldItem()
        this.#emit('inventoryTransaction', transaction)
    }

    handleItemStackResponse(packet) {
        for (const response of packet.responses ?? []) {
            const applied = response.status === 'ok' ? this.#applyStackResponse(response) : []

            const pending = this.#pendingRequests.get(response.request_id)
            if (pending) {
                clearTimeout(pending.timer)
                this.#pendingRequests.delete(response.request_id)
                pending.resolve({
                    ok: response.status === 'ok',
                    status: response.status,
                    response,
                    applied,
                })
            }
            this.#emit('inventoryStackResponse', response)
        }
    }

    handleMobEquipment(packet) {
        if (!this.bot.player || BigInt(packet.runtime_entity_id) !== BigInt(this.bot.player.runtimeId)) return

        const slot = packet.selected_slot ?? packet.slot ?? this.selectedSlot
        if (slot >= 0 && slot < 9) this.selectedSlot = slot
        this.#updateHeldItem(packet.item)
    }

    handlePlayerHotbar(packet) {
        if (packet.select_slot && packet.selected_slot >= 0 && packet.selected_slot < 9) {
            this.selectedSlot = packet.selected_slot
            this.#updateHeldItem()
        }
    }

    #applyStackResponse(response) {
        const applied = []

        for (const container of response.containers ?? []) {
            const slotType = container.slot_type
            const inventory = this.#resolveInventory(undefined, slotType)
            if (!inventory) continue

            const originalItems = new Map()
            const itemsByStackId = new Map()
            for (let slot = 0; slot < inventory.size; slot++) {
                const item = inventory.slots[slot]
                if (!item) continue
                originalItems.set(slot, item)
                if (item.stackId) itemsByStackId.set(item.stackId, item)
            }

            const updates = []
            const affectedSlots = new Set()
            for (const slotData of container.slots ?? []) {
                let slot = slotData.slot
                const containerId = typeof slotType === 'string' ? slotType : slotType?.container_id
                if (containerId === 'offhand' && slot === 1) slot = 0
                if (slot < 0 || slot >= inventory.size) continue

                affectedSlots.add(slot)
                if (slotData.count === 0) {
                    updates.push({ slot, item: undefined, sourceSlot: undefined })
                    continue
                }

                const item = itemsByStackId.get(slotData.item_stack_id) ?? originalItems.get(slot)
                if (!item) continue
                const updated = BedrockItemStack.copyFrom(item)
                updated.count = slotData.count
                updated.stackId = slotData.item_stack_id ?? item.stackId
                updates.push({
                    slot,
                    item: updated,
                    sourceSlot: [...originalItems].find(([, candidate]) => candidate === item)?.[0],
                })
            }

            for (const update of updates) {
                if (
                    update.sourceSlot !== undefined &&
                    update.sourceSlot !== update.slot &&
                    !affectedSlots.has(update.sourceSlot)
                ) {
                    inventory.setItem(update.sourceSlot, undefined)
                }
            }
            for (const update of updates) {
                inventory.setItem(update.slot, update.item)
                applied.push({ inventory, slot: update.slot })
            }
        }

        return applied
    }

    #resolveContainerOwner(packet) {
        const runtimeEntityId = packet.runtime_entity_id
        if (runtimeEntityId !== undefined && runtimeEntityId !== -1) {
            try {
                const entity = this.bot.world?.getEntityByUniqueId(BigInt(runtimeEntityId))
                if (entity) return entity
            } catch {}
        }

        const { x, y, z } = packet.coordinates ?? {}
        if (![x, y, z].every(Number.isFinite)) return undefined
        return this.bot.world?.getDimension(this.bot.player?.dimension)?.getBlock(x, y, z)
    }

    #updateHeldItem(networkItem) {
        const item = networkItem ? this.#toItemStack(networkItem) : this.heldItem
        this.#emit('heldItemChange', item)
    }

    createSlotReference(inventory, slot) {
        const item = inventory.getItem(slot)
        let containerId = inventory.requestContainerId
        let requestSlot = slot
        let dynamicContainerId

        if (inventory === this.player) {
            containerId = slot < 9 ? 'hotbar' : 'inventory'
        } else if (inventory === this.offhand) {
            containerId = 'offhand'
            requestSlot = 0
        } else if (inventory === this.armor) {
            containerId = 'armor'
        } else if (inventory.requestContainerId === 'container') {
            dynamicContainerId = undefined
        }

        return {
            containerId,
            slot: requestSlot,
            stackId: item?.stackId ?? 0,
            dynamicContainerId,
        }
    }

    createSlotInfo(reference) {
        if (!this.#protocolAtLeast(FULL_CONTAINER_NAME_PROTOCOL)) {
            let slotType = reference.containerId
            if (reference.containerId === 'offhand') slotType = 'offhand'
            return {
                slot_type: slotType,
                slot: reference.containerId === 'offhand' ? 1 : reference.slot,
                stack_id: reference.stackId,
            }
        }

        const slotType = {
            container_id: reference.containerId,
        }
        if (reference.dynamicContainerId !== undefined) {
            slotType.dynamic_container_id = reference.dynamicContainerId
        } else if (this.protocolVersion < 729) {
            slotType.dynamic_container_id = 0
        }

        let slot = reference.slot
        if (reference.containerId === 'offhand') slot = 1

        return {
            slot_type: slotType,
            slot,
            stack_id: reference.stackId,
        }
    }

    #cursorReference(stackId = 0) {
        return {
            containerId: 'cursor',
            slot: 0,
            stackId,
            dynamicContainerId: undefined,
        }
    }

    async #sendStackRequest(actions, timeout = 5000) {
        const requestId = this.#nextRequestId
        this.#nextRequestId -= 2

        const result = new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                this.#pendingRequests.delete(requestId)
                reject(new Error(`Inventory request ${requestId} timed out`))
            }, timeout)
            this.#pendingRequests.set(requestId, { resolve, reject, timer })
        })

        this.bot.packets.write('item_stack_request', {
            requests: [{
                request_id: requestId,
                actions,
                custom_names: [],
                cause: 0,
            }],
        })

        return result
    }

    selectSlot(slot) {
        if (!Number.isInteger(slot) || slot < 0 || slot >= 9) {
            throw new RangeError(`Hotbar slot must be between 0 and 8, received: ${slot}`)
        }

        const item = this.player.getItem(slot)
        this.bot.packets.write('mob_equipment', {
            runtime_entity_id: this.bot.player.runtimeId,
            item: item?.toNetwork({ includeStackId: false }) ?? { network_id: 0 },
            slot,
            selected_slot: slot,
            window_id: inventoryWindowIds.inventory,
        })
        this.selectedSlot = slot
        this.#updateHeldItem()
    }

    async swapSlots(sourceSlot, destinationSlot) {
        const sourceItem = this.player.getItem(sourceSlot)
        const destinationItem = this.player.getItem(destinationSlot)
        if (!sourceItem) throw new Error(`Source slot ${sourceSlot} is empty`)

        const source = this.createSlotReference(this.player, sourceSlot)
        const destination = this.createSlotReference(this.player, destinationSlot)
        let actions

        if (destinationItem) {
            actions = [{
                type_id: 'swap',
                source: this.createSlotInfo(source),
                destination: this.createSlotInfo(destination),
            }]
        } else {
            actions = [{
                type_id: 'take',
                count: sourceItem.count,
                source: this.createSlotInfo(source),
                destination: this.createSlotInfo(destination),
            }]
        }

        const result = await this.#sendStackRequest(actions)
        if (!result.ok) return result

        if (!this.#responseApplied(result,
            { inventory: this.player, slot: sourceSlot },
            { inventory: this.player, slot: destinationSlot },
        )) {
            if (destinationItem) {
                this.player.swapSlots(sourceSlot, destinationSlot)
            } else {
                const moved = BedrockItemStack.copyFrom(sourceItem)
                this.player.setItem(sourceSlot, undefined)
                this.player.setItem(destinationSlot, moved)
            }
        }
        this.#updateHeldItem()
        return result
    }

    async dropItem(slot, count = 1) {
        const item = this.player.getItem(slot)
        if (!item) throw new Error(`Slot ${slot} is empty`)
        if (!Number.isInteger(count) || count <= 0 || count > item.count) {
            throw new RangeError(`Invalid item count ${count}`)
        }

        const source = this.createSlotReference(this.player, slot)
        const result = await this.#sendStackRequest([{
            type_id: 'drop',
            count,
            source: this.createSlotInfo(source),
            randomly: false,
        }])
        if (!result.ok) return result

        if (!this.#responseApplied(result, { inventory: this.player, slot })) {
            if (count === item.count) this.player.setItem(slot, undefined)
            else {
                item.count -= count
                this.player.setItem(slot, item)
            }
        }
        this.#updateHeldItem()
        return result
    }

    #responseApplied(result, ...targets) {
        if (!result.applied?.length) return false
        return targets.every(({ inventory, slot }) => result.applied.some(update => {
            return update.inventory === inventory && update.slot === slot
        }))
    }

    #canStack(first, second) {
        if (first.networkId !== second.networkId || first.meta !== second.meta) return false
        if (first.nbt?.type !== undefined && second.nbt?.type !== undefined) {
            return BedrockNBT.equal(first.nbt, second.nbt)
        }
        return JSON.stringify(first.nbt) === JSON.stringify(second.nbt)
    }

    async transfer(sourceInventory, sourceSlot, destinationInventory, destinationSlot, count) {
        if (sourceInventory === destinationInventory && sourceSlot === destinationSlot) {
            throw new Error('Source and destination slots must be different')
        }
        const sourceItem = sourceInventory.getItem(sourceSlot)
        if (!sourceItem) throw new Error(`Source slot ${sourceSlot} is empty`)

        const destinationItem = destinationInventory.getItem(destinationSlot)
        if (destinationItem && !this.#canStack(sourceItem, destinationItem)) {
            throw new Error(`Destination slot ${destinationSlot} contains a different item`)
        }

        const movedCount = count ?? sourceItem.count
        if (!Number.isInteger(movedCount) || movedCount <= 0 || movedCount > sourceItem.count) {
            throw new RangeError(`Invalid item count ${movedCount}`)
        }
        if (destinationItem && destinationItem.count + movedCount > destinationItem.stackSize) {
            throw new Error(`Destination slot ${destinationSlot} cannot hold ${movedCount} more items`)
        }

        const source = this.createSlotReference(sourceInventory, sourceSlot)
        const destination = this.createSlotReference(destinationInventory, destinationSlot)
        const actions = [{
            type_id: 'take',
            count: movedCount,
            source: this.createSlotInfo(source),
            destination: this.createSlotInfo(destination),
        }]

        const result = await this.#sendStackRequest(actions)
        if (!result.ok) return result

        if (!this.#responseApplied(result,
            { inventory: sourceInventory, slot: sourceSlot },
            { inventory: destinationInventory, slot: destinationSlot },
        )) {
            if (movedCount === sourceItem.count) sourceInventory.setItem(sourceSlot, undefined)
            else {
                sourceItem.count -= movedCount
                sourceInventory.setItem(sourceSlot, sourceItem)
            }

            if (destinationItem) {
                destinationItem.count += movedCount
                destinationInventory.setItem(destinationSlot, destinationItem)
            } else {
                const moved = BedrockItemStack.copyFrom(sourceItem)
                moved.count = movedCount
                destinationInventory.setItem(destinationSlot, moved)
            }
        }
        this.#updateHeldItem()
        return result
    }

    async deposit(slot, count = 1) {
        if (!this.current) throw new Error('No container is open')
        const sourceItem = this.player.getItem(slot)
        if (!sourceItem) throw new Error(`Slot ${slot} is empty`)

        const destination = this.current.slots.findIndex((item, index) => {
            if (!item) return true
            return item.name === sourceItem.name && item.count + count <= item.stackSize
        })
        if (destination < 0) throw new Error('The open container has no suitable free slot')
        return this.transfer(this.player, slot, this.current, destination, count)
    }

    async withdraw(slot, count = 1) {
        if (!this.current) throw new Error('No container is open')
        const sourceItem = this.current.getItem(slot)
        if (!sourceItem) throw new Error(`Slot ${slot} is empty`)

        const destination = this.player.slots.findIndex((item, index) => {
            if (!item) return true
            return item.name === sourceItem.name && item.count + count <= item.stackSize
        })
        if (destination < 0) throw new Error('The player inventory has no suitable free slot')
        return this.transfer(this.current, slot, this.player, destination, count)
    }

    async openBlock(position, face = 1, timeout = 10000) {
        if (!this.bot.player) throw new Error('The bot player is not initialized')
        const { x, y, z } = position
        const opened = this.#waitForContainerOpen(timeout)
        const heldItem = this.heldItem?.toNetwork({ includeStackId: false }) ?? { network_id: 0 }
        const blockRuntimeId = this.bot.world
            ?.getDimension(this.bot.player.dimension)
            ?.getBlockId(x, y, z) ?? 0

        const faceDirections = [
            { x: 0, y: -1, z: 0 },
            { x: 0, y: 1, z: 0 },
            { x: 0, y: 0, z: -1 },
            { x: 0, y: 0, z: 1 },
            { x: -1, y: 0, z: 0 },
            { x: 1, y: 0, z: 0 },
        ]
        const direction = faceDirections[face] ?? faceDirections[1]

        const pos = this.bot.player.position

        this.bot.packets.write('player_action', {
            runtime_entity_id: this.bot.player.runtimeId,
            action: 'start_item_use_on',
            position: { x, y, z },
            result_position: { x: x + direction.x, y: y + direction.y, z: z + direction.z },
            face,
        })

        this.bot.packets.write('animate', {
            action_id: 'swing_arm',
            runtime_entity_id: this.bot.player.runtimeId,
        })

        const transactionData = {
            action_type: 'click_block',
            block_position: { x, y, z },
            face,
            hotbar_slot: this.selectedSlot,
            held_item: heldItem,
            player_pos: {
                x: pos.x,
                y: pos.y + 1.62,
                z: pos.z,
            },
            click_pos: {
                x: 0.5 + direction.x * 0.5,
                y: 0.5 + direction.y * 0.5,
                z: 0.5 + direction.z * 0.5,
            },
            block_runtime_id: blockRuntimeId,
        }
        if (this.#protocolAtLeast(FULL_CONTAINER_NAME_PROTOCOL)) {
            transactionData.trigger_type = 'player_input'
            transactionData.client_prediction = 'success'
        }

        this.bot.packets.write('inventory_transaction', {
            transaction: {
                legacy: { legacy_request_id: 0 },
                transaction_type: 'item_use',
                actions: [],
                transaction_data: transactionData,
            },
        })

        setTimeout(() => {
            this.bot.packets.write('player_action', {
                runtime_entity_id: this.bot.player.runtimeId,
                action: 'stop_item_use_on',
                position: { x: x + direction.x, y: y + direction.y, z: z + direction.z },
                result_position: { x: 0, y: 0, z: 0 },
                face: 0,
            })
        }, 150)

        return opened
    }

    async openEntity(entity, timeout = 10000) {
        const opened = this.#waitForContainerOpen(timeout)
        const packet = {
            action_id: 'open_inventory',
            target_entity_id: entity.uniqueId ?? entity.runtimeId,
        }
        if (this.#protocolAtLeast(INTERACT_HAS_POSITION_PROTOCOL)) packet.has_position = false
        this.bot.packets.write('interact', packet)
        return opened
    }

    async closeContainer(timeout = 5000) {
        if (!this.current) return
        const inventory = this.current
        const closed = new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('Container close timed out')), timeout)
            const handler = closedInventory => {
                if (closedInventory.id !== inventory.id) return
                clearTimeout(timer)
                this.events.off('inventoryClose', handler)
                resolve(closedInventory)
            }
            this.events.on('inventoryClose', handler)
        })

        this.bot.packets.write('container_close', {
            window_id: inventory.id,
            window_type: inventory.type,
            server: false,
        })
        return closed
    }

    disconnect() {
        for (const [, pending] of this.#pendingRequests) {
            clearTimeout(pending.timer)
            pending.reject(new Error('Disconnected'))
        }
        this.#pendingRequests.clear()
    }

    #waitForContainerOpen(timeout) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                this.events.off('inventoryOpen', handler)
                reject(new Error('Container open timed out'))
            }, timeout)
            const handler = inventory => {
                clearTimeout(timer)
                resolve(inventory)
            }
            this.events.once('inventoryOpen', handler)
        })
    }
}