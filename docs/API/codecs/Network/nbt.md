[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / codecs/Network/nbt

## NBTCodecNetwork

Network NBT Codec! Use only in protocol.

### Constructors

#### Constructor

> **new NBTCodecNetwork**(): [`NBTCodecNetwork`](#nbtcodecnetwork)

##### Returns

[`NBTCodecNetwork`](#nbtcodecnetwork)

### Methods

#### decode()

> `static` **decode**(`buffer`): `false` \| \{ `name`: `any`; `type`: `string`; `value`: `any`; \}

##### Parameters

###### buffer

`any`

##### Returns

`false` \| \{ `name`: `any`; `type`: `string`; `value`: `any`; \}

#### encode()

> `static` **encode**(`object`): `Buffer`\<`ArrayBuffer`\>

##### Parameters

###### object

`any`

##### Returns

`Buffer`\<`ArrayBuffer`\>
