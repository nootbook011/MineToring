[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / core/Storage/Binary/PalettedStorage

## PalettedStorage

### Constructors

#### Constructor

> **new PalettedStorage**(`storage?`, `palette?`): [`PalettedStorage`](#palettedstorage)

##### Parameters

###### storage?

`any` = `undefined`

###### palette?

`any` = `undefined`

##### Returns

[`PalettedStorage`](#palettedstorage)

### Properties

#### bitsPerBlock

> **bitsPerBlock**: `any`

#### blocksPerWord

> **blocksPerWord**: `any`

#### byteLength

> **byteLength**: `any`

#### mask

> **mask**: `any`

#### wordsCount

> **wordsCount**: `any`

### Accessors

#### isEmpty

##### Get Signature

> **get** **isEmpty**(): `boolean`

###### Returns

`boolean`

#### palette

##### Get Signature

> **get** **palette**(): `any`[]

###### Returns

`any`[]

##### Set Signature

> **set** **palette**(`array`): `void`

###### Parameters

###### array

`any`[]

###### Returns

`void`

#### storage

##### Get Signature

> **get** **storage**(): `any`

###### Returns

`any`

##### Set Signature

> **set** **storage**(`array`): `void`

###### Parameters

###### array

`any`

###### Returns

`void`

### Methods

#### create()

> **create**(`bitsPerBlock?`): [`PalettedStorage`](#palettedstorage)

##### Parameters

###### bitsPerBlock?

`number` = `2`

##### Returns

[`PalettedStorage`](#palettedstorage)

#### forEach()

> **forEach**(`callback`): `void`

##### Parameters

###### callback

`any`

##### Returns

`void`

#### get()

> **get**(`x`, `y`, `z`): `any`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`any`

#### getBitIndex()

> **getBitIndex**(`x`, `y`, `z`): `number`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`number`

#### getPaletteIndex()

> **getPaletteIndex**(`x`, `y`, `z`): `number`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`number`

#### initBits()

> **initBits**(`index`, `offset`, `data`): `void`

##### Parameters

###### index

`any`

###### offset

`any`

###### data

`any`

##### Returns

`void`

#### read()

> **read**(`stream`): `void`

##### Parameters

###### stream

`any`

##### Returns

`void`

#### readBits()

> **readBits**(`index`, `offset`): `number`

##### Parameters

###### index

`any`

###### offset

`any`

##### Returns

`number`

#### search()

> **search**(`targetIds`): `false` \| `number`[]

##### Parameters

###### targetIds

`any`

##### Returns

`false` \| `number`[]

#### set()

> **set**(`x`, `y`, `z`, `id`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### id

`any`

##### Returns

`void`

#### setPaletteIndex()

> **setPaletteIndex**(`x`, `y`, `z`, `i`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### i

`any`

##### Returns

`void`

#### write()

> **write**(`stream`): `void`

##### Parameters

###### stream

`any`

##### Returns

`void`

#### writeBits()

> **writeBits**(`index`, `offset`, `data`): `void`

##### Parameters

###### index

`any`

###### offset

`any`

###### data

`any`

##### Returns

`void`

#### copyFrom()

> `static` **copyFrom**(`other`): [`PalettedStorage`](#palettedstorage)

##### Parameters

###### other

`any`

##### Returns

[`PalettedStorage`](#palettedstorage)

***

## ProxyPalettedStorage

### Constructors

#### Constructor

> **new ProxyPalettedStorage**(`palettedStorage`): [`ProxyPalettedStorage`](#proxypalettedstorage)

##### Parameters

###### palettedStorage

`any`

##### Returns

[`ProxyPalettedStorage`](#proxypalettedstorage)

### Accessors

#### isEmpty

##### Get Signature

> **get** **isEmpty**(): `boolean`

###### Returns

`boolean`

#### palette

##### Get Signature

> **get** **palette**(): `any`[]

###### Returns

`any`[]

#### storage

##### Get Signature

> **get** **storage**(): `any`

###### Returns

`any`

### Methods

#### create()

> **create**(): [`PalettedStorage`](#palettedstorage)

##### Returns

[`PalettedStorage`](#palettedstorage)

#### forEach()

> **forEach**(`callback`): `void`

##### Parameters

###### callback

`any`

##### Returns

`void`

#### get()

> **get**(`x`, `y`, `z`): `any`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`any`

#### getBitIndex()

> **getBitIndex**(`x`, `y`, `z`): `number`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`number`

#### getPaletteIndex()

> **getPaletteIndex**(`x`, `y`, `z`): `number`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`number`

#### readBits()

> **readBits**(`index`, `offset`): `number`

##### Parameters

###### index

`any`

###### offset

`any`

##### Returns

`number`

#### search()

> **search**(`targetIds`): `false` \| `number`[]

##### Parameters

###### targetIds

`any`

##### Returns

`false` \| `number`[]

#### write()

> **write**(`stream`): `void`

##### Parameters

###### stream

`any`

##### Returns

`void`
