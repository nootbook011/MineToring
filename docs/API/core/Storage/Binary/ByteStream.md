[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / core/Storage/Binary/ByteStream

## ByteStream

### Constructors

#### Constructor

> **new ByteStream**(`buffer`): [`ByteStream`](#bytestream)

##### Parameters

###### buffer

`any`

##### Returns

[`ByteStream`](#bytestream)

### Properties

#### buffer

> **buffer**: `Buffer`\<`ArrayBuffer`\>

#### readOffset

> **readOffset**: `number` = `0`

#### size

> **size**: `number` = `0`

#### writeOffset

> **writeOffset**: `number` = `0`

### Methods

#### getBuffer()

> **getBuffer**(): `Buffer`\<`ArrayBuffer`\>

##### Returns

`Buffer`\<`ArrayBuffer`\>

#### peek()

> **peek**(): `number`

##### Returns

`number`

#### peekUInt8()

> **peekUInt8**(): `number`

##### Returns

`number`

#### readBuffer()

> **readBuffer**(`length`): `Buffer`\<`ArrayBuffer`\>

##### Parameters

###### length

`any`

##### Returns

`Buffer`\<`ArrayBuffer`\>

#### readByte()

> **readByte**(): `number`

##### Returns

`number`

#### readDoubleLE()

> **readDoubleLE**(): `number`

##### Returns

`number`

#### readFloatLE()

> **readFloatLE**(): `number`

##### Returns

`number`

#### readInt16LE()

> **readInt16LE**(): `number`

##### Returns

`number`

#### readInt32LE()

> **readInt32LE**(): `number`

##### Returns

`number`

#### readInt64LE()

> **readInt64LE**(): `bigint`

##### Returns

`bigint`

#### readInt8()

> **readInt8**(): `number`

##### Returns

`number`

#### readStringNT()

> **readStringNT**(`encoding?`): `string`

##### Parameters

###### encoding?

`string` = `'utf8'`

##### Returns

`string`

#### readUInt16BE()

> **readUInt16BE**(): `number`

##### Returns

`number`

#### readUInt16LE()

> **readUInt16LE**(): `number`

##### Returns

`number`

#### readUInt32BE()

> **readUInt32BE**(): `number`

##### Returns

`number`

#### readUInt32LE()

> **readUInt32LE**(): `number`

##### Returns

`number`

#### readUInt64BE()

> **readUInt64BE**(): `bigint`

##### Returns

`bigint`

#### readUInt64LE()

> **readUInt64LE**(): `bigint`

##### Returns

`bigint`

#### readUInt8()

> **readUInt8**(): `number`

##### Returns

`number`

#### readVarInt()

> **readVarInt**(): `number`

##### Returns

`number`

#### readVarLong()

> **readVarLong**(): `bigint`

##### Returns

`bigint`

#### readZigZagVarInt()

> **readZigZagVarInt**(): `number`

##### Returns

`number`

#### readZigZagVarLong()

> **readZigZagVarLong**(): `bigint`

##### Returns

`bigint`

#### resizeForWriteIfNeeded()

> **resizeForWriteIfNeeded**(`bytes`): `void`

##### Parameters

###### bytes

`any`

##### Returns

`void`

#### writeBuffer()

> **writeBuffer**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeDoubleBE()

> **writeDoubleBE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeDoubleLE()

> **writeDoubleLE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeFloatBE()

> **writeFloatBE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeFloatLE()

> **writeFloatLE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt16BE()

> **writeInt16BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt16LE()

> **writeInt16LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt32BE()

> **writeInt32BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt32LE()

> **writeInt32LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt64BE()

> **writeInt64BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt64LE()

> **writeInt64LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeInt8()

> **writeInt8**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeStringNT()

> **writeStringNT**(`value`, `encoding?`): `void`

##### Parameters

###### value

`any`

###### encoding?

`string` = `'utf8'`

##### Returns

`void`

#### writeStringRaw()

> **writeStringRaw**(`value`, `encoding?`): `void`

##### Parameters

###### value

`any`

###### encoding?

`string` = `'utf8'`

##### Returns

`void`

#### writeUInt16BE()

> **writeUInt16BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt16LE()

> **writeUInt16LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt32BE()

> **writeUInt32BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt32LE()

> **writeUInt32LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt64BE()

> **writeUInt64BE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt64LE()

> **writeUInt64LE**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeUInt8()

> **writeUInt8**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeVarInt()

> **writeVarInt**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeVarLong()

> **writeVarLong**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeZigZagVarInt()

> **writeZigZagVarInt**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### writeZigZagVarlong()

> **writeZigZagVarlong**(`value`): `void`

##### Parameters

###### value

`any`

##### Returns

`void`

#### from()

> `static` **from**(`payload`): `false` \| [`ByteStream`](#bytestream)

##### Parameters

###### payload

`any`[] \| `Buffer`\<`ArrayBufferLike`\> \| [`ByteStream`](#bytestream)

##### Returns

`false` \| [`ByteStream`](#bytestream)
