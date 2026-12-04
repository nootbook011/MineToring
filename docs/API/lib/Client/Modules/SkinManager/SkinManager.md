[**minetoring**](../../../../README.md)

***

[minetoring](../../../../README.md) / lib/Client/Modules/SkinManager/SkinManager

## SkinManager

### Extends

- [`BaseModule`](../BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new SkinManager**(`bot`): [`SkinManager`](#skinmanager)

##### Parameters

###### bot

`any`

##### Returns

[`SkinManager`](#skinmanager)

##### Inherited from

[`BaseModule`](../BaseModule.md#basemodule).[`constructor`](../BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](../BaseModule.md#basemodule).[`bot`](../BaseModule.md#bot)

#### skin

> **skin**: [`BedrockSkin`](../../../Storage/BedrockSkin.md#bedrockskin)

#### name

> `static` **name**: `string` = `'skinManager'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Overrides

[`BaseModule`](../BaseModule.md#basemodule).[`name`](../BaseModule.md#name)

### Methods

#### copySkin()

> **copySkin**(`skin`, `regenerateIds?`): `boolean`

Applies other skin class to the bot.

##### Parameters

###### skin

[`BedrockSkin`](../../../Storage/BedrockSkin.md#bedrockskin)

###### regenerateIds?

`boolean` = `true`

Regenerates the skinId and capeId of the skin before applying it in the game.

##### Returns

`boolean`

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### loadOfficialSkin()

> **loadOfficialSkin**(`skinName?`): `void`

Load one of the pre-installed official Minecraft skins, if skinName is not set, then selects a random skin from the list.

##### Parameters

###### skinName?

`string` = `undefined`

##### Returns

`void`

#### loadSkin()

> **loadSkin**(`skinPath`, `capePath`, `armSize?`): `Promise`\<`void`\>

Loads a custom skin and cape from the direct path to PNG textures and automatically applies it in the game.

##### Parameters

###### skinPath

`string`

###### capePath

`string`

###### armSize?

`"wide"` \| `"slim"` = `"wide"`

##### Returns

`Promise`\<`void`\>

#### loadSkinInGame()

> **loadSkinInGame**(`skin?`): `void`

##### Parameters

###### skin?

[`BedrockSkin`](../../../Storage/BedrockSkin.md#bedrockskin) = `...`

##### Returns

`void`

#### loadSkinWithGeometry()

> **loadSkinWithGeometry**(`skinPath`, `capePath`, `geometryPath`, `geometryIdentifier`): `Promise`\<`void`\>

The same as .loadSkin method, but it allows you to load custom geometry, it may not work on most servers.

##### Parameters

###### skinPath

`string`

###### capePath

`string`

###### geometryPath

`string`

###### geometryIdentifier

`string`

Identifier of the geometry used by this skin and defined inside geometry.json file.

##### Returns

`Promise`\<`void`\>
