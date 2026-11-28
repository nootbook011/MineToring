export const TAG = [
    'end',
    'byte',
    'short',
    'int',
    'long',
    'float',
    'double',
    'byteArray',
    'string',
    'list',
    'compound',
    'intArray',
    'longArray',
]
export const TAG_NAMES = {
    END: 'end',
    BYTE: 'byte',
    SHORT: 'short',
    INT: 'int',
    LONG: 'long',
    FLOAT: 'float',
    DOUBLE: 'double',
    BYTEARRAY: 'byteArray',
    STRING: 'string',
    LIST: 'list',
    COMPOUND: 'compound',
    INTARRAY: 'intArray',
    LONGARRAY: 'longArray',
}

export class BedrockNBT {
    static equal(nbt1, nbt2) {
        if (nbt1 === nbt2) return true
        if (!nbt1 || !nbt2 || nbt1.type !== nbt2.type) return false

        const v1 = nbt1.value
        const v2 = nbt2.value

        switch (nbt1.type) {
            case 'compound': {
                const keys = Object.keys(v1)
                if (keys.length !== Object.keys(v2).length) return false
                for (let i = 0; i < keys.length; i++) {
                    const k = keys[i]
                    if (!(k in v2) || !this.equal(v1[k], v2[k])) return false
                }
                return true
            }

            case 'list': {
                const len = v1.length
                if (len !== v2.length) return false
                for (let i = 0; i < len; i++) {
                    if (!this.equal(v1[i], v2[i])) return false
                }
                return true
            }

            case 'byteArray':
            case 'intArray': {
                const len = v1.length;
                if (len !== v2.length) return false
                for (let i = 0; i < len; i++) {
                    if (v1[i] !== v2[i]) return false
                }
                return true
            }

            case 'longArray': {
                const len = v1.length
                if (len !== v2.length) return false
                for (let i = 0; i < len; i++) {
                    const a = v1[i], b = v2[i]
                    if (a[0] !== b[0] || a[1] !== b[1]) return false
                }
                return true
            }

            case 'long':
                return v1[0] === v2[0] && v1[1] === v2[1]

            default:
                return v1 === v2
        }
    }

    static toObject(nbt) {
        function transform(value, type) {
            if (type == TAG_NAMES.COMPOUND) {
                const obj = {}
                for (const key in value) {
                    const node = value[key]
                    obj[key] = transform(node.value, node.type)
                }
                return obj
            }
            if (type == TAG_NAMES.LIST) {
                const arr = []
                for (let i = 0; i < value.value.length; i++) {
                    arr[i] = transform(value.value[i], value.type)
                }
                return arr
            }

            return value
        }
        return transform(nbt.value, nbt.type)
    }
}