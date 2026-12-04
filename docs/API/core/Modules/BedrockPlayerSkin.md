[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/Modules/BedrockPlayerSkin

## BedrockPlayerSkin

### Extends

- [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

### Constructors

#### Constructor

> **new BedrockPlayerSkin**(): [`BedrockPlayerSkin`](#bedrockplayerskin)

##### Returns

[`BedrockPlayerSkin`](#bedrockplayerskin)

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`constructor`](../../lib/Storage/BedrockSkin.md#constructor)

### Properties

#### capeData

> **capeData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

##### data

> **data**: `Buffer`\<`ArrayBuffer`\>

##### height

> **height**: `number` = `0`

##### width

> **width**: `number` = `0`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`capeData`](../../lib/Storage/BedrockSkin.md#capedata)

#### capeId

> **capeId**: `string` = `''`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`capeId`](../../lib/Storage/BedrockSkin.md#capeid)

#### color

> **color**: `string` = `"#0"`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`color`](../../lib/Storage/BedrockSkin.md#color)

#### geometryData

> **geometryData**: `any` = `undefined`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`geometryData`](../../lib/Storage/BedrockSkin.md#geometrydata)

#### geometryIdentifier

> **geometryIdentifier**: `string` = `""`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`geometryIdentifier`](../../lib/Storage/BedrockSkin.md#geometryidentifier)

#### skinData

> **skinData**: \{ `data`: `Buffer`\<`ArrayBuffer`\>; `height`: `number`; `width`: `number`; \}

##### data

> **data**: `Buffer`\<`ArrayBuffer`\>

##### height

> **height**: `number` = `0`

##### width

> **width**: `number` = `0`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`skinData`](../../lib/Storage/BedrockSkin.md#skindata)

#### skinId

> **skinId**: `string`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`skinId`](../../lib/Storage/BedrockSkin.md#skinid)

#### skinPackId

> **skinPackId**: `string` = `''`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`skinPackId`](../../lib/Storage/BedrockSkin.md#skinpackid)

#### verified

> **verified**: `boolean` = `false`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`verified`](../../lib/Storage/BedrockSkin.md#verified)

#### name

> `static` **name**: `string` = `'skin'`

Returns the name of the function. Function names are read-only and can not be changed.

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

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`fullSkinId`](../../lib/Storage/BedrockSkin.md#fullskinid)

#### hasCapeData

##### Get Signature

> **get** **hasCapeData**(): `boolean`

###### Returns

`boolean`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`hasCapeData`](../../lib/Storage/BedrockSkin.md#hascapedata)

#### hasSkinData

##### Get Signature

> **get** **hasSkinData**(): `boolean`

###### Returns

`boolean`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`hasSkinData`](../../lib/Storage/BedrockSkin.md#hasskindata)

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

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`skinName`](../../lib/Storage/BedrockSkin.md#skinname)

### Methods

#### generateCapeId()

> **generateCapeId**(): `void`

##### Returns

`void`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`generateCapeId`](../../lib/Storage/BedrockSkin.md#generatecapeid)

#### generateSkinId()

> **generateSkinId**(): `void`

##### Returns

`void`

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`generateSkinId`](../../lib/Storage/BedrockSkin.md#generateskinid)

#### injector()

> **injector**(`player`): `void`

##### Parameters

###### player

`any`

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

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`load`](../../lib/Storage/BedrockSkin.md#load)

#### loadCape()

> **loadCape**(`pathToImage`, `capeId?`): `Promise`\<`void`\>

##### Parameters

###### pathToImage

`any`

###### capeId?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`loadCape`](../../lib/Storage/BedrockSkin.md#loadcape)

#### loadGeometry()

> **loadGeometry**(`pathToJSON`, `identifier`): `Promise`\<`void`\>

##### Parameters

###### pathToJSON

`any`

###### identifier

`any`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`loadGeometry`](../../lib/Storage/BedrockSkin.md#loadgeometry)

#### loadSkin()

> **loadSkin**(`pathToImage`, `skinId?`): `Promise`\<`void`\>

##### Parameters

###### pathToImage

`any`

###### skinId?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`loadSkin`](../../lib/Storage/BedrockSkin.md#loadskin)

#### write()

> **write**(`pathToWriteDir`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`write`](../../lib/Storage/BedrockSkin.md#write)

#### writeCape()

> **writeCape**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`writeCape`](../../lib/Storage/BedrockSkin.md#writecape)

#### writeGeometry()

> **writeGeometry**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`writeGeometry`](../../lib/Storage/BedrockSkin.md#writegeometry)

#### writeSkin()

> **writeSkin**(`pathToWriteDir`, `fileName?`): `Promise`\<`void`\>

##### Parameters

###### pathToWriteDir

`any`

###### fileName?

`any` = `undefined`

##### Returns

`Promise`\<`void`\>

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`writeSkin`](../../lib/Storage/BedrockSkin.md#writeskin)

#### copyFrom()

> `static` **copyFrom**(`skin`): [`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

##### Parameters

###### skin

`any`

##### Returns

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin)

##### Inherited from

[`BedrockSkin`](../../lib/Storage/BedrockSkin.md#bedrockskin).[`copyFrom`](../../lib/Storage/BedrockSkin.md#copyfrom)
