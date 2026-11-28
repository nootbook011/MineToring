import { ByteStream } from "#Core/Storage/Binary/ByteStream"
import { PalettedStorage, ProxyPalettedStorage } from "#Core/Storage/Binary/PalettedStorage"
import { DIMENSIONS_DATA as dimData } from "#Core/Storage/constants"
import { CodecError } from "#extra/errors"

export class ChunkBiomesCodec {
    static decode(payload, BChunk) {
        const stream = ByteStream.from(payload)
        if (!stream) return false
        const { maxCY, minCY } = dimData[BChunk.dimension]
        let proxy

        for (let y = minCY; stream.peek() !== undefined && y <= maxCY; y++) {
            if (stream.peek() === 0xff) {
                if (!proxy) throw new CodecError(`Cannot use last section.`)
                BChunk.setBiomeSection(y, proxy)
                stream.readByte()
                continue
            }

            const storage = new PalettedStorage()
            const paletteType = stream.readByte()
            const isRuntimeIds = (paletteType & 1) === 1
            if (!isRuntimeIds) throw new CodecError('This method decode only network data.')

            const bitsPerBlock = paletteType >> 1
            storage.create(bitsPerBlock)

            if (bitsPerBlock === 0) storage.palette.push(stream.readVarInt() >> 1)
            else {
                storage.read(stream)
                const paletteSize = stream.readVarInt() >> 1

                for (let i = 0; i < paletteSize; i++) {
                    storage.palette[i] = stream.readVarInt() >> 1
                }
            }

            BChunk.setBiomeSection(y, storage)

            if (stream.peek() === 0xff) proxy = new ProxyPalettedStorage(storage)
        }

        return true
    }

    static encode(BChunk) {
        const stream = new ByteStream()
        const { maxCY, minCY } = dimData[BChunk.dimension]

        for (let y = minCY; y <= maxCY; y++) {
            const biome = BChunk.biomes[y]
            if (biome instanceof ProxyPalettedStorage || biome === undefined) {
                stream.writeUInt8(0xFF)
                continue
            }

            const bitsPerBlock = biome.bitsPerBlock
            const paletteType = (bitsPerBlock << 1) | 1 // Runtime
            stream.writeUInt8(paletteType)
            if (bitsPerBlock === 0) {
                stream.writeVarInt(biome.palette[0] << 1)
                continue
            }

            biome.write(stream)
            stream.writeVarInt(biome.palette.length << 1)
            for (const id of biome.palette) {
                stream.writeVarInt(id << 1)
            }
        }

        return stream.getBuffer()
    }
}
export class ChunkBorderBlocksCodec {
    static decode(payload) {
        const stream = ByteStream.from(payload)
        if (!stream) return false

        const result = []
        const countByte = stream.readByte()
        const count = countByte == 0 ? 256 : countByte

        for (let i = 0; i < count; i++) {
            if (stream.peek() === undefined) break

            const packedXZ = stream.readByte()
            result.push(packedXZ)
        }

        return result
    }

    static encode(data) {
        const stream = new ByteStream()

        stream.writeUInt8(data.length == 256 ? 0 : data.length)

        for (let i = 0; i < data.length; i++) {
            stream.writeUInt8(Number(data[i]))
        }

        return stream.getBuffer()
    }
}