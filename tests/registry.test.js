import { beforeEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { BedrockRegistry } from "minetoring/core/World/BedrockRegistry"
import { blocksRuntimeIdsHashGenerator } from 'minetoring/codecs/Level/nbt'


describe('Bedrock Registry', () => {
    const TESTED_VERSION = '1.21.50'
    const ITEMSTATES = [
        {
            name: "minecraft:dirt",
            runtime_id: 3,
            component_based: false
        },
        {
            name: "minecraft:coal",
            runtime_id: 326,
            component_based: true
        }
    ]

    /** @type {import("minetoring/core/World/BedrockRegistry").BedrockRegistryInstance} */
    let registry

    beforeEach(() => {
        registry = new BedrockRegistry(TESTED_VERSION)
    })

    it('Initialization for 1.21.50 version', () => {
        assert.equal(registry.blocks?.[0]?.name, 'air', 'Data from Minecraft-data was not loaded.')
        assert.equal(registry.version?.version, 766, 'Version does not match the expected.')
    })

    it('Hashed Runtime Ids handle', (t) => {
        registry.initBlocks(blocksRuntimeIdsHashGenerator)
        registry.loadItemStates(ITEMSTATES)
        const itemDirtId = 3

        const blockStoneHashedId = -2144268767
        const blockStoneId = 2403

        assert.equal(registry.items[itemDirtId]?.name, 'dirt', 'Items not loadded.')
        assert.equal(registry.itemsByRuntimeId[itemDirtId]?.name, 'dirt', 'ItemsRuntimeId not loadded.')

        const stoneBlock = registry.blocksByRuntimeId[blockStoneHashedId]

        assert.equal(stoneBlock?.name, 'stone', `Mismatch with Blocks in BlocksByRuntimeId register.`)
    })
})