[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/Modules/BedrockPlayerSkin

# BedrockPlayerSkin

## Extends

- [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

## Constructors

### Constructor

> **new BedrockPlayerSkin**(): [`BedrockPlayerSkin`](#bedrockplayerskin)

**Returns**: [`BedrockPlayerSkin`](#bedrockplayerskin)

**Inherited from**: [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#constructorbedrockskin)

## Properties

### capeData

> **capeData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

**data**:

> **data**: `Buffer`\<`ArrayBuffer`\>

**height**:

> **height**: `number` = `0`

**width**:

> **width**: `number` = `0`

**Inherited from**: [`capeData`](../../lib/Storage/BedrockSkin.md#capedata)

### capeId

> **capeId**: `string` = `''`

**Inherited from**: [`capeId`](../../lib/Storage/BedrockSkin.md#capeid)

### color

> **color**: `string` = `"#0"`

**Inherited from**: [`color`](../../lib/Storage/BedrockSkin.md#color)

### geometryData

> **geometryData**: `any` = `undefined`

**Inherited from**: [`geometryData`](../../lib/Storage/BedrockSkin.md#geometrydata)

### geometryIdentifier

> **geometryIdentifier**: `string` = `""`

**Inherited from**: [`geometryIdentifier`](../../lib/Storage/BedrockSkin.md#geometryidentifier)

### skinData

> **skinData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

**data**:

> **data**: `Buffer`\<`ArrayBuffer`\>

**height**:

> **height**: `number` = `0`

**width**:

> **width**: `number` = `0`

**Inherited from**: [`skinData`](../../lib/Storage/BedrockSkin.md#skindata)

### skinId

> **skinId**: `string`

**Inherited from**: [`skinId`](../../lib/Storage/BedrockSkin.md#skinid)

### skinPackId

> **skinPackId**: `string` = `''`

**Inherited from**: [`skinPackId`](../../lib/Storage/BedrockSkin.md#skinpackid)

### verified

> **verified**: `boolean` = `false`

**Inherited from**: [`verified`](../../lib/Storage/BedrockSkin.md#verified)

### name

> `static` **name**: `string` = `'skin'`

Returns the name of the function. Function names are read-only and can not be changed.

## Accessors

### fullSkinId

#### Get Signature

> **get** **fullSkinId**(): `string`

**Returns**: `string`

#### Set Signature

> **set** **fullSkinId**(`v`): `void`

**Parameters**:

- v (`string`)

**Returns**: `void`

**Inherited from**: [`fullSkinId`](../../lib/Storage/BedrockSkin.md#fullskinid)

### hasCapeData

#### Get Signature

> **get** **hasCapeData**(): `boolean`

**Returns**: `boolean`

**Inherited from**: [`hasCapeData`](../../lib/Storage/BedrockSkin.md#hascapedata)

### hasSkinData

#### Get Signature

> **get** **hasSkinData**(): `boolean`

**Returns**: `boolean`

**Inherited from**: [`hasSkinData`](../../lib/Storage/BedrockSkin.md#hasskindata)

### skinName

#### Get Signature

> **get** **skinName**(): `string`

**Returns**: `string`

#### Set Signature

> **set** **skinName**(`v`): `void`

**Parameters**:

- v (`string`)

**Returns**: `void`

**Inherited from**: [`skinName`](../../lib/Storage/BedrockSkin.md#skinname)

## Methods

### generateCapeId()

> **generateCapeId**(): `void`

**Returns**: `void`

**Inherited from**: `BedrockSkin.generateCapeId`

### generateSkinId()

> **generateSkinId**(): `void`

**Returns**: `void`

**Inherited from**: `BedrockSkin.generateSkinId`

### injector()

> **injector**(`player`): `void`

**Parameters**:

- player (`any`)

**Returns**: `void`

### load()

> **load**(`skinPath`, `capePath`, `geometryPath`, `geometryIdentifier`): `Promise`\<`void`\>

**Parameters**:

- skinPath (`string`)
- capePath (`string`)
- geometryPath (`string`)
- geometryIdentifier (`string`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.load`

### loadCape()

> **loadCape**(`pathToImage`, `capeId?`): `Promise`\<`void`\>

**Parameters**:

- pathToImage (`any`)
- capeId (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.loadCape`

### loadGeometry()

> **loadGeometry**(`pathToJSON`, `identifier`): `Promise`\<`void`\>

**Parameters**:

- pathToJSON (`any`)
- identifier (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.loadGeometry`

### loadSkin()

> **loadSkin**(`pathToImage`, `skinId?`): `Promise`\<`void`\>

**Parameters**:

- pathToImage (`any`)
- skinId (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.loadSkin`

### write()

> **write**(`pathToWriteDir`): `Promise`\<`void`\>

**Parameters**:

- pathToWriteDir (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.write`

### writeCape()

> **writeCape**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

**Parameters**:

- pathToWriteDir (`any`)
- fileName (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.writeCape`

### writeGeometry()

> **writeGeometry**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

**Parameters**:

- pathToWriteDir (`any`)
- fileName (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.writeGeometry`

### writeSkin()

> **writeSkin**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

**Parameters**:

- pathToWriteDir (`any`)
- fileName (`any`)

**Returns**: `Promise`\<`void`\>

**Inherited from**: `BedrockSkin.writeSkin`

### copyFrom()

> `static` **copyFrom**(`skin`): [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

**Parameters**:

- skin (`any`)

**Returns**: [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

**Inherited from**: `BedrockSkin.copyFrom`
