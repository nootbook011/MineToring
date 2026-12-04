[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / lib/Storage/BedrockSkin

## BedrockSkin

### Extended by

- [`BedrockPlayerSkin`](../../core/Modules/BedrockPlayerSkin.md#bedrockplayerskin)

### Constructors

#### Constructor

> **new BedrockSkin**(): [`BedrockSkin`](#bedrockskin)

##### Returns

[`BedrockSkin`](#bedrockskin)

### Properties

#### capeData

> **capeData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

##### data

> **data**: `Buffer`\<`ArrayBuffer`\>

##### height

> **height**: `number` = `0`

##### width

> **width**: `number` = `0`

#### capeId

> **capeId**: `string` = `''`

#### color

> **color**: `string` = `"#0"`

#### geometryData

> **geometryData**: `any` = `undefined`

#### geometryIdentifier

> **geometryIdentifier**: `string` = `""`

#### skinData

> **skinData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

##### data

> **data**: `Buffer`\<`ArrayBuffer`\>

##### height

> **height**: `number` = `0`

##### width

> **width**: `number` = `0`

#### skinId

> **skinId**: `string`

#### skinPackId

> **skinPackId**: `string` = `''`

#### verified

> **verified**: `boolean` = `false`

### Accessors

#### fullSkinId

##### Get Signature

> **get** **fullSkinId**(): `string`

###### Returns

`string`

##### Set Signature

> **set** **fullSkinId**(`v`): `void`

###### Parameters

###### v

`string`

###### Returns

`void`

#### hasCapeData

##### Get Signature

> **get** **hasCapeData**(): `boolean`

###### Returns

`boolean`

#### hasSkinData

##### Get Signature

> **get** **hasSkinData**(): `boolean`

###### Returns

`boolean`

#### skinName

##### Get Signature

> **get** **skinName**(): `string`

###### Returns

`string`

##### Set Signature

> **set** **skinName**(`v`): `void`

###### Parameters

###### v

`string`

###### Returns

`void`

### Methods

#### generateCapeId()

> **generateCapeId**(): `void`

##### Returns

`void`

#### generateSkinId()

> **generateSkinId**(): `void`

##### Returns

`void`

#### load()

> **load**(`skinPath`, `capePath`, `geometryPath`, `geometryIdentifier`): `Promise`\<`void`\>

##### Parameters

###### skinPath

`string`

###### capePath

`string`

###### geometryPath

`string`

###### geometryIdentifier

`string`

##### Returns

`Promise`\<`void`\>

#### loadCape()

> **loadCape**(`pathToImage`, `capeId?`): `Promise`\<`void`\>

##### Parameters

###### pathToImage

`any`

###### capeId?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

#### loadGeometry()

> **loadGeometry**(`pathToJSON`, `identifier`): `Promise`\<`void`\>

##### Parameters

###### pathToJSON

`any`

###### identifier

`any`

##### Returns

`Promise`\<`void`\>

#### loadSkin()

> **loadSkin**(`pathToImage`, `skinId?`): `Promise`\<`void`\>

##### Parameters

###### pathToImage

`any`

###### skinId?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

#### write()

> **write**(`pathToWriteDir`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

##### Returns

`Promise`\<`void`\>

#### writeCape()

> **writeCape**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

#### writeGeometry()

> **writeGeometry**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

#### writeSkin()

> **writeSkin**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

#### copyFrom()

> `static` **copyFrom**(`skin`): [`BedrockSkin`](#bedrockskin)

##### Parameters

###### skin

`any`

##### Returns

[`BedrockSkin`](#bedrockskin)
