[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockChunk

## BedrockChunk

### Extends

- [`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies)

### Constructors

#### Constructor

> **new BedrockChunk**(`registryOrVersion`): [`BedrockChunk`](#bedrockchunk)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockChunk`](#bedrockchunk)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`constructor`](BedrockRegistry.md#constructor)

### Properties

#### biomes

> **biomes**: \{ \} = `{}`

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

#### subChunks

> **subChunks**: \{ \} = `{}`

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

#### hasBiomes

##### Get Signature

> **get** **hasBiomes**(): `boolean`

###### Returns

`boolean`

#### hasSubChunks

##### Get Signature

> **get** **hasSubChunks**(): `boolean`

###### Returns

`boolean`

#### position

##### Get Signature

> **get** **position**(): \{ `x`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

##### Set Signature

> **set** **position**(`v2`): `void`

###### Parameters

###### v2

###### x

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

> **create**(`x`, `z`, `dimension`): [`BedrockChunk`](#bedrockchunk)

##### Parameters

###### x

`any`

###### z

`any`

###### dimension

`any`

##### Returns

[`BedrockChunk`](#bedrockchunk)

#### createBiomeSection()

> **createBiomeSection**(`y`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### y

`number`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

#### createSubChunk()

> **createSubChunk**(`y`): [`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

Create and return empty subchunk.

##### Parameters

###### y

`number`

Y coordinate of subchunk

##### Returns

[`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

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

#### findBlocks()

> **findBlocks**(`targetsIds`): \{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

Efficient method for searching data inside the chunk.

##### Parameters

###### targetsIds

`Set`\<`number`\>

##### Returns

\{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

###### iterator

> **iterator**: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>

###### length

> **length**: `number` = `result.size`

#### getBiome()

> **getBiome**(`x`, `y`, `z`): `Biome`

Returns the Biome Data from Minecraft-Data lib at the chunk local coordinates

##### Parameters

###### x

`number`

###### y

`number`

###### z

`number`

##### Returns

`Biome`

#### getBiomeId()

> **getBiomeId**(`x`, `y`, `z`): `any`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`any`

#### getBiomeSection()

> **getBiomeSection**(`y`, `lazy?`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### y

`number`

###### lazy?

`boolean` = `false`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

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

#### getOrCreateBiomeSection()

> **getOrCreateBiomeSection**(`y`): [`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

##### Parameters

###### y

`number`

##### Returns

[`PalettedStorage`](../Storage/Binary/PalettedStorage.md#palettedstorage)

#### getOrCreateSubChunk()

> **getOrCreateSubChunk**(`y`): [`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

Returns a subchunk class in the Y column. If it is missing and located within Y coordinate of dimension, it creates a new empty subchunk and returns it.

##### Parameters

###### y

`number`

Y coordinate of subchunk

##### Returns

[`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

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

#### getSubChunk()

> **getSubChunk**(`y`): [`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

Returns a SubChunk class in the Y column.

##### Parameters

###### y

`number`

Y coordinate of SubChunk.

##### Returns

[`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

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

> **init**(`version`): [`BedrockChunk`](#bedrockchunk)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockChunk`](#bedrockchunk)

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

#### setBiomeId()

> **setBiomeId**(`x`, `y`, `z`, `id`): `void`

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

#### setBiomeSection()

> **setBiomeSection**(`y`, `biomeSection`): `void`

##### Parameters

###### y

`number`

###### biomeSection

`any`

##### Returns

`void`

#### setBlock()

> **setBlock**(`x`, `y`, `z`, `block`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

###### block

`any`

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

#### setSubChunk()

> **setSubChunk**(`y`, `subChunk`): `void`

Set SubChunk class to Y column.

##### Parameters

###### y

`number`

Y coordinate of SubChunk.

###### subChunk

[`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)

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
