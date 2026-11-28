import { ByteStream } from "#Core/Storage/Binary/ByteStream"
import { TAG as TAG_NAMES } from "#Core/Storage/BedrockNBT"
import { CodecError } from "#extra/errors"

const TAG = Object.fromEntries(TAG_NAMES.map((v, i) => [v, i] ))

/**
 * Network NBT Codec! Use only in protocol.
 */
export class NBTCodecNetwork {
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
        const len = stream.readVarInt()
        if (len === 0) return ''
        return stream.readBuffer(len).toString('utf8')
    }
    static #readPayload(stream, typeId) {
        switch (typeId) {
            case TAG.byte: return stream.readInt8()
            case TAG.short: return stream.readInt16LE()
            case TAG.int: return stream.readZigZagVarInt()
            case TAG.long: return stream.readZigZagVarLong()
            case TAG.float: return stream.readFloatLE()
            case TAG.double: return stream.readDoubleLE()
            case TAG.string: return this.#readString(stream)

            case TAG.byteArray: {
                const len = stream.readZigZagVarInt()
                return stream.readBuffer(len)
            }
            case TAG.list: {
                const elemTypeId = stream.readUInt8()
                const len = stream.readZigZagVarInt()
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
                const len = stream.readZigZagVarInt()
                const value = new Array(len)
                for (let i = 0; i < len; i++) value[i] = stream.readInt32LE()
                return value
            }
            case TAG.longArray: {
                const len = stream.readZigZagVarInt()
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
        stream.writeVarInt(buf.length)
        stream.writeBuffer(buf)
    }
    static #writePayload(stream, typeId, value) {
        switch (typeId) {
            case TAG.byte: return stream.writeInt8(Number(value))
            case TAG.short: return stream.writeInt16LE(Number(value))
            case TAG.int: return stream.writeZigZagVarInt(Number(value))
            case TAG.long: return stream.writeZigZagVarlong(BigInt(value))
            case TAG.float: return stream.writeFloatLE(Number(value))
            case TAG.double: return stream.writeDoubleLE(Number(value))
            case TAG.string: return this.#writeString(stream, String(value))

            case TAG.byteArray: {
                const buf = Buffer.from(value)
                stream.writeZigZagVarInt(buf.length)
                stream.writeBuffer(buf)
                break
            }
            case TAG.list: {
                const elemTypeId = TAG[value.type] ?? TAG.END
                stream.writeUInt8(elemTypeId)
                stream.writeZigZagVarInt(value.value.length)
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
                stream.writeZigZagVarInt(value.length)
                for (const v of value) stream.writeInt32LE(Number(v))
                break
            }
            case TAG.longArray: {
                stream.writeZigZagVarInt(value.length)
                for (const v of value) stream.writeInt64LE(BigInt(v))
                break
            }

            default:
                throw new CodecError(`Unknown NBT type id: ${typeId}`)
        }
    }
}