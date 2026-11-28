import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
import { BedrockRegistry } from "#Core/World/BedrockRegistry";
import { EventEmitter } from 'node:events'
import { ChunkAccessError } from "#extra/errors";
import { BedrockChunk } from "./BedrockChunk.js";
import { DIMENSIONS_DATA as dimData } from "#Core/Storage/constants";
import { Vector2, Vector3, V3 } from "#Core/Storage/BedrockVectors";
import { showValue } from "#extra/extraFunctions";

/**
 * @typedef {import("#Core/Storage/BedrockVectors").V3type} V3type
 */

export class BedrockDimension extends BedrockPlugins {
    #id = 0
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry

    events = new EventEmitter()
    /** @type {Map<number, BedrockChunk>} */
    map = new Map()

    get id() { return this.#id }
    set id(id) { if (typeof id == 'number') this.#id = id; else throw new TypeError(`Expected number, received: ${typeof id}`) }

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

    create(id) {
        if (!this.registry) throw new TypeError(`Initialize dependencies using .init() method first.`)
        this.id = id
        return this
    }

    isYInDimensionBounds(y) {
        const { minCY = -Infinity, maxCY = Infinity } = dimData[this.id]
        return !(y > maxCY || y < minCY)
    }

    getOrCreateChunk(x, z) {
        return this.getChunk(x, z) ?? this.createChunk(x, z)
    }

    createChunk(x, z) {
        const chunk = new BedrockChunk(this.registry)
        chunk.create(x, z, this.id)
        this.map.set(Vector2.pack(x, z), chunk)
        return chunk
    }

    /**
     * Returns the BedrockChunk at the specified coordinates.
     * @param {number} x Chunk X
     * @param {number} z Chunk Z
     * @returns {BedrockChunk|undefined}
     */
    getChunk(x, z) {
        return this.map.get(Vector2.pack(x, z))
    }

    setChunk(x, z, chunk) {
        if (!(chunk instanceof BedrockChunk)) throw new TypeError(`Expected BedrockChunk class, received: ${typeof chunk}`)
        this.map.set(Vector2.pack(x, z), chunk)
    }

    // Blocks

    /**
     * Returns the full class of the block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {import("./BedrockBlock.js").BedrockBlock|undefined}
     */
    getBlock(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.getBlock(x & 15, y, z & 15)
    }
    /**
     * Set block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {import("#World/BedrockBlock").BedrockBlock} block 
     * @throws {ChunkAccessError}
     */
    setBlock(x, y, z, block) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) throw new ChunkAccessError(`Chunk at ${x >> 4}, ${z >> 4} is not loaded, cannot write block data.`)

        const cx = x & 15; const cz = z & 15
        const oldBlockid = chunk.getBlockId(cx, y, cz, 0)
        chunk.setBlock(cx, y, cz, block)
        this.events.emit('blockUpdate',
            block.metadata,
            this.registry.blocksByRuntimeId[oldBlockid],
            { x, y, z }
        )
    }

    /**
     * 
     * @param {number} x 
     * @param {number} y 
     * @param {number} z 
     * @param {number} [l=0] - layer of block 
     * @returns {import('minecraft-data').IndexedBlock|undefined}
     */
    getBlockMetadata(x, y, z, l = 0) {
        const id = this.getBlockId(x, y, z, l)
        return this.registry.blocksByRuntimeId[id]
    }

    /**
     * Returns RuntimeId of the block at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @param {number} [l=0] Layer of block id
     * @returns {number|undefined}
     */
    getBlockId(x, y, z, l = 0) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.getBlockId(x & 15, y, z & 15, l)
    }
    setBlockId(x, y, z, l, id) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) throw new ChunkAccessError(`Chunk at ${x >> 4}, ${z >> 4} is not loaded, cannot write block data.`)

        const cx = x & 15; const cz = z & 15
        const oldBlockid = chunk.getBlockId(cx, y, cz, l)
        chunk.setBlockId(cx, y, cz, l, id)
        this.events.emit('blockUpdate',
            this.registry.blocksByRuntimeId[id],
            this.registry.blocksByRuntimeId[oldBlockid],
            { x, y, z }
        )
    }

    getBlockEntity(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.getBlockEntity(x & 15, y, z & 15)
    }
    hasBlockEntity(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.hasBlockEntity(x & 15, y, z & 15)
    }
    setBlockEntity(x, y, z, rawNBT) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) throw new ChunkAccessError(`Chunk at ${x >> 4}, ${z >> 4} is not loaded, cannot write block data.`)

        const cx = x & 15; const cz = z & 15
        const oldNbt = chunk.getBlockEntity(cx, y, cz)
        chunk.setBlockEntity(cx, y, cz, rawNBT)
        this.events.emit('blockNBTUpdate', rawNBT, oldNbt, { x, y, z })
    }
    deleteBlockEntity(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.deleteBlockEntity(x & 15, y, z & 15)
    }

    /**
     * Returns the Biome Data from Minecraft-Data lib at the world coordinates
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {import("minecraft-data").Biome|undefined}
     */
    getBiome(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.getBiome(x & 15, y, z & 15)
    }

    getBiomeId(x, y, z) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) return undefined

        return chunk.getBiomeId(x & 15, y, z & 15)
    }

    setBiomeId(x, y, z, id) {
        const chunk = this.getChunk(x >> 4, z >> 4)
        if (!chunk) throw new ChunkAccessError(`Chunk at ${x >> 4}, ${z >> 4} is not loaded, cannot write block data.`)

        const cx = x & 15; const cz = z & 15
        const oldBiomeId = chunk.getBiomeId(cx, y, cz)
        chunk.setBiomeId(cx, y, cz, id)
        this.events.emit('biomeUpdate',
            this.registry.biomes[id],
            this.registry.biomes[oldBiomeId],
            { x, y, z })
    }

    /**
     * Returns generator with all the blocks in the area.
     * @param {V3type} from - World coordinates of area angle.
     * @param {V3type} to - World coordinates of area angle.
     */
    getBlocks(from, to) {
        const min = {
            x: Math.min(from.x, to.x),
            y: Math.min(from.y, to.y),
            z: Math.min(from.z, to.z)
        }
        const max = {
            x: Math.max(from.x, to.x),
            y: Math.max(from.y, to.y),
            z: Math.max(from.z, to.z)
        }
        const getBlocksLength = (from, to) => {
            return (Math.abs(to.x - from.x) + 1) *
                (Math.abs(to.y - from.y) + 1) *
                (Math.abs(to.z - from.z) + 1)
        }

        function* iterator() {
            for (let y = min.y; y <= max.y; y++) {
                for (let x = min.x; x <= max.x; x++) {
                    for (let z = min.z; z <= max.z; z++) {
                        yield V3(x, y, z)
                    }
                }
            }
        }

        return { iterator: iterator(), length: getBlocksLength(min, max) }
    }

    /**
     * Efficient method for searching data inside the world.
     * @param {Set<Number>} targetsIds
     * @param {V3type} from - Coordinates of the search angle.
     * @param {V3type} to - Coordinates of the search angle.
     */
    findBlocks(targetsIds, from, to) {
        if (!Vector3.isValid(from) || !Vector3.isValid(to)) throw new TypeError(
            `Expected V3 on parameters [from, to], received ${showValue(from)} ${showValue(to)}`
        )
        if (Array.isArray(targetsIds)) targetsIds = new Set(targetsIds)

        const min = V3(
            Math.min(from.x, to.x),
            Math.min(from.y, to.y),
            Math.min(from.z, to.z)
        )
        const max = V3(
            Math.max(from.x, to.x),
            Math.max(from.y, to.y),
            Math.max(from.z, to.z)
        )

        const minSubChunk = Vector3.toChunk(min.x, min.y, min.z)
        const maxSubChunk = Vector3.toChunk(max.x, max.y, max.z)

        const result = new Set()
        for (let y = minSubChunk.y; y <= maxSubChunk.y; y++) {
            for (let x = minSubChunk.x; x <= maxSubChunk.x; x++) {
                for (let z = minSubChunk.z; z <= maxSubChunk.z; z++) {
                    const subChunk = this.getChunk(x, z)?.getSubChunk(y)
                    if (!subChunk?.hasBlocks) continue
                    const { x: dx, y: dy, z: dz } = subChunk.from

                    for (const storage of subChunk.blocks) {
                        const localResult = storage.search(targetsIds)
                        if (!localResult) continue

                        for (let i = 0; i < localResult.length; i++) {
                            const packed = localResult[i]
                            const worldX = ((packed >> 8) & 0xF) + dx
                            const worldY = (packed & 0xF) + dy
                            const worldZ = ((packed >> 4) & 0xF) + dz

                            if (
                                worldX >= min.x && worldX <= max.x &&
                                worldY >= min.y && worldY <= max.y &&
                                worldZ >= min.z && worldZ <= max.z
                            ) result.add(Vector3.pack(worldX, worldY, worldZ))
                        }
                    }
                }
            }
        }

        function* iterator() {
            for (const packedV3 of result) {
                yield Vector3.unpack(packedV3)
            }
        }

        return { iterator: iterator(), length: result.size }
    }
}