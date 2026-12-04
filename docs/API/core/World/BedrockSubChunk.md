[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockSubChunk

## BedrockSubChunk

### Extends

- [`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies)

### Constructors

#### Constructor

> **new BedrockSubChunk**(`registryOrVersion`): [`BedrockSubChunk`](#bedrocksubchunk)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockSubChunk`](#bedrocksubchunk)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`constructor`](BedrockRegistry.md#constructor)

### Properties

#### blockEntities

> **blockEntities**: `Map`\<`number`, `any`\>

#### blocks

> **blocks**: [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)[] = `[]`

#### dimension

> **dimension**: `number` = `0`

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`plugins`](BedrockRegistry.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`registry`](BedrockRegistry.md#registry)

### Accessors

#### from

##### Get Signature

> **get** **from**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### hasBlocks

##### Get Signature

> **get** **hasBlocks**(): `boolean`

###### Returns

`boolean`

#### position

##### Get Signature

> **get** **position**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

##### Set Signature

> **set** **position**(`v3`): `void`

###### Parameters

###### v3

###### x

`any`

###### y

`any`

###### z

`any`

###### Returns

`void`

#### to

##### Get Signature

> **get** **to**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### version

##### Get Signature

> **get** **version**(): `string`

provides the current version of `.registry` inside the class.

###### Returns

`string`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`version`](BedrockRegistry.md#version)

### Methods

#### create()

> **create**(`x`, `y`, `z`, `dimension`): [`BedrockSubChunk`](#bedrocksubchunk)

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### dimension

`any`

##### Returns

[`BedrockSubChunk`](#bedrocksubchunk)

#### createLayer()

> **createLayer**(`layer`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### layer

`any`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

#### deleteBlockEntity()

> **deleteBlockEntity**(`x`, `y`, `z`): `boolean`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`boolean`

#### getBlock()

> **getBlock**(`x`, `y`, `z`): [`BedrockBlock`](BedrockBlock.md#bedrockblock)

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

[`BedrockBlock`](BedrockBlock.md#bedrockblock)

#### getBlockEntity()

> **getBlockEntity**(`x`, `y`, `z`): `any`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`any`

#### getBlockId()

> **getBlockId**(`x`, `y`, `z`, `l`): `any`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### l

`any`

##### Returns

`any`

#### getLayer()

> **getLayer**(`layer`, `lazy?`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### layer

`any`

###### lazy?

`boolean` = `false`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

#### getOrCreateLayer()

> **getOrCreateLayer**(`layer`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### layer

`any`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

#### getOrLoadPlugin()

> **getOrLoadPlugin**\<`T`\>(`plugin`, `name?`): `InstanceType`\<`T`\>

Returns the plugin if it is loaded, otherwise it loads it.

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name?

`string` = `undefined`

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`getOrLoadPlugin`](BedrockRegistry.md#getorloadplugin)

#### getPlugin()

> **getPlugin**\<`T`\>(`plugin`, `name?`): `InstanceType`\<`T`\>

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name?

`string` = `undefined`

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`getPlugin`](BedrockRegistry.md#getplugin)

#### hasBlockEntity()

> **hasBlockEntity**(`x`, `y`, `z`): `boolean`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`boolean`

#### hasPlugin()

> **hasPlugin**(`plugin`, `name?`): `boolean`

##### Parameters

###### plugin

`any`

###### name?

`any` = `undefined`

##### Returns

`boolean`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`hasPlugin`](BedrockRegistry.md#hasplugin)

#### init()

> **init**(`version`): [`BedrockSubChunk`](#bedrocksubchunk)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockSubChunk`](#bedrocksubchunk)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`init`](BedrockRegistry.md#init)

#### loadPlugin()

> **loadPlugin**\<`T`\>(`plugin`, `name`, `safeLoad?`): `InstanceType`\<`T`\>

Loads a single plugin into the BedrockPlugins instance.

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name

`string`

###### safeLoad?

`boolean` = `false`

If a plugin with that name has already been loaded, returns false and does not overwrite it.

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`loadPlugin`](BedrockRegistry.md#loadplugin)

#### loadPlugins()

> **loadPlugins**(`plugins`): `void`

Loads multiple plugins into the BedrockPlugins instance.

##### Parameters

###### plugins

`any`[] \| `Record`\<`string`, `any`\>

An object with plugin names as keys and plugin instances as values, or an array of plugin instances.

##### Returns

`void`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`loadPlugins`](BedrockRegistry.md#loadplugins)

#### setBlock()

> **setBlock**(`x`, `y`, `z`, `block`): `void`

##### Parameters

###### x

`number`

###### y

`number`

###### z

`number`

###### block

[`BedrockBlock`](BedrockBlock.md#bedrockblock)

##### Returns

`void`

#### setBlockEntity()

> **setBlockEntity**(`x`, `y`, `z`, `rawNBT`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### rawNBT

`any`

##### Returns

`void`

#### setBlockId()

> **setBlockId**(`x`, `y`, `z`, `l`, `id`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### l

`any`

###### id

`any`

##### Returns

`void`

#### setLayer()

> **setLayer**(`layer`, `storage`): `void`

##### Parameters

###### layer

`any`

###### storage

`any`

##### Returns

`void`

#### unloadPlugin()

> **unloadPlugin**(`plugin`, `name?`): `boolean`

Unloads a plugin from the BedrockPlugins instance.

##### Parameters

###### plugin

`any`

###### name?

`string` = `undefined`

##### Returns

`boolean`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`unloadPlugin`](BedrockRegistry.md#unloadplugin)
