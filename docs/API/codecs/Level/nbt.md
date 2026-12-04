[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / codecs/Level/nbt

## NBTCodecLevel

LevelDB NBT Codec! Use to load/save in disk or load hashed RuntimeIds.

### Constructors

#### Constructor

> **new NBTCodecLevel**(): [`NBTCodecLevel`](#nbtcodeclevel)

##### Returns

[`NBTCodecLevel`](#nbtcodeclevel)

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

***

## blocksRuntimeIdsHashGenerator()

> **blocksRuntimeIdsHashGenerator**(`name`, `states`): `number`

### Parameters

#### name

`any`

#### states

`any`

### Returns

`number`
