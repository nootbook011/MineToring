import { ByteStream } from "#Core/Storage/Binary/ByteStream"
import { TAG as TAG_NAMES } from "#Core/Storage/BedrockNBT"
import { CodecError } from "#extra/errors"

const TAG = Object.fromEntries(TAG_NAMES.map((v, i) => [v, i]))

/**
 * LevelDB NBT Codec! Use to load/save in disk or load hashed RuntimeIds.
 */
export class NBTCodecLevel {
    static decode(buffer) {
        const stream = ByteStream.from(buffer)
        if (!stream) return false

        const root = this.#readTag(stream)
        if (!root) throw new CodecError('Empty NBT (TAG_End at root)')
        return root
    }
    static encode(object) {
        const stream = new ByteStream()
        this.#writeTag(
            stream,
            object,
            true
        )
        return stream.getBuffer()
    }

    // read
    static #readTag(stream) {
        if (stream.peek() === undefined) return null
        const typeId = stream.readUInt8()
        if (typeId === TAG.end) return null
        const name = this.#readString(stream)
        const value = this.#readPayload(stream, typeId)
        return { type: TAG_NAMES[typeId], name, value }
    }
    static #readString(stream) {
        const len = stream.readUInt16LE()
        if (len === 0) return ''
        return stream.readBuffer(len).toString('utf8')
    }
    static #readPayload(stream, typeId) {
        switch (typeId) {
            case TAG.byte: return stream.readInt8()
            case TAG.short: return stream.readInt16LE()
            case TAG.int: return stream.readInt32LE()
            case TAG.long: return stream.readInt64LE()
            case TAG.float: return stream.readFloatLE()
            case TAG.double: return stream.readDoubleLE()
            case TAG.string: return this.#readString(stream)

            case TAG.byteArray: {
                const len = stream.readInt32LE()
                return stream.readBuffer(len)
            }
            case TAG.list: {
                const elemTypeId = stream.readUInt8()
                const len = stream.readInt32LE()
                const value = new Array(len)
                for (let i = 0; i < len; i++) value[i] = this.#readPayload(stream, elemTypeId)
                return { type: TAG_NAMES[elemTypeId], value }
            }
            case TAG.compound: {
                const value = {}
                while (true) {
                    const tag = this.#readTag(stream)
                    if (!tag) break
                    value[tag.name] = { type: tag.type, value: tag.value }
                }
                return value
            }
            case TAG.intArray: {
                const len = stream.readInt32LE()
                const value = new Array(len)
                for (let i = 0; i < len; i++) value[i] = stream.readInt32LE()
                return value
            }
            case TAG.longArray: {
                const len = stream.readInt32LE()
                const value = new Array(len)
                for (let i = 0; i < len; i++) value[i] = stream.readInt64LE()
                return value
            }

            default:
                throw new CodecError(`Unknown NBT tag id: ${typeId}`)
        }
    }

    // write
    static #writeTag(stream, tag) {
        if (!tag) return stream.writeUInt8(TAG.end)
        const typeId = TAG[tag.type]
        if (typeId === undefined) throw new CodecError(`Unknown NBT type: ${tag.type}`)
        stream.writeUInt8(typeId)
        this.#writeString(stream, tag.name ?? '')
        this.#writePayload(stream, typeId, tag.value)
    }
    static #writeString(stream, str) {
        const buf = Buffer.from(str, 'utf8')
        if (buf.length > 0xffff) throw new CodecError('String too long for NBT (uint16)')
        stream.writeUInt16LE(buf.length)
        stream.writeBuffer(buf)
    }
    static #writePayload(stream, typeId, value) {
        switch (typeId) {
            case TAG.byte: return stream.writeInt8(Number(value))
            case TAG.short: return stream.writeInt16LE(Number(value))
            case TAG.int: return stream.writeInt32LE(Number(value))
            case TAG.long: return stream.writeInt64LE(toBigInt(value))
            case TAG.float: return stream.writeFloatLE(Number(value))
            case TAG.double: return stream.writeDoubleLE(Number(value))
            case TAG.string: return this.#writeString(stream, String(value))

            case TAG.byteArray: {
                const buf = Buffer.from(value)
                stream.writeInt32LE(buf.length)
                stream.writeBuffer(buf)
                break
            }
            case TAG.list: {
                const elemTypeId = TAG[value.type] ?? TAG.END
                stream.writeUInt8(elemTypeId)
                stream.writeInt32LE(value.value.length)
                for (const elem of value.value) this.#writePayload(stream, elemTypeId, elem)
                break
            }
            case TAG.compound: {
                for (const key of Object.keys(value)) {
                    const child = value[key]
                    this.#writeTag(stream, { type: child.type, name: key, value: child.value }, false)
                }
                this.#writeTag(stream, null, false)
                break
            }
            case TAG.intArray: {
                stream.writeInt32LE(value.length)
                for (const v of value) stream.writeInt32LE(Number(v))
                break
            }
            case TAG.longArray: {
                stream.writeInt32LE(value.length)
                for (const v of value) stream.writeInt64LE(toBigInt(v))
                break
            }

            default:
                throw new CodecError(`Unknown NBT type id: ${typeId}`)
        }
    }
}

export function blocksRuntimeIdsHashGenerator(name, states) {
    const sortedStates = {}
    for (const key of Object.keys(states).sort()) {
        sortedStates[key] = states[key]
    }
    const tag = {
        type: 'compound', value: {
            name: { type: 'string', value: name.includes(':') ? name : `minecraft:${name}` },
            states: { type: 'compound', value: sortedStates }
        }
    }
    const buf = NBTCodecLevel.encode(tag)
    return computeFnv1a32Hash(buf)
}

function computeFnv1a32Hash(buf) {
    const FNV1_OFFSET_32 = 0x811c9dc5
    let h = FNV1_OFFSET_32
    for (let i = 0; i < buf.length; i++) {
        h ^= buf[i] & 0xff
        h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)
    }
    return h & 0xffffffff
}