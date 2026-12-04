[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockDimension

## BedrockDimension

### Extends

- [`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies)

### Constructors

#### Constructor

> **new BedrockDimension**(`registryOrVersion`): [`BedrockDimension`](#bedrockdimension)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockDimension`](#bedrockdimension)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`constructor`](BedrockRegistry.md#constructor)

### Properties

#### events

> **events**: `EventEmitter`\<`any`\>

#### map

> **map**: `Map`\<`number`, [`BedrockChunk`](BedrockChunk.md#bedrockchunk)\>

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

#### id

##### Get Signature

> **get** **id**(): [`dimensionIdsType`](#dimensionidstype)

###### Returns

[`dimensionIdsType`](#dimensionidstype)

##### Set Signature

> **set** **id**(`id`): `void`

###### Parameters

###### id

[`dimensionIdsType`](#dimensionidstype)

###### Returns

`void`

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

> **create**(`id`): [`BedrockDimension`](#bedrockdimension)

##### Parameters

###### id

`any`

##### Returns

[`BedrockDimension`](#bedrockdimension)

#### createChunk()

> **createChunk**(`x`, `z`): [`BedrockChunk`](BedrockChunk.md#bedrockchunk)

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

[`BedrockChunk`](BedrockChunk.md#bedrockchunk)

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

> **findBlocks**(`targetsIds`, `from`, `to`): \{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

Efficient method for searching data inside the world.

##### Parameters

###### targetsIds

`Set`\<`number`\>

###### from

[`Vector3type`](../Storage/BedrockVectors.md#vector3type)

Coordinates of the search angle.

###### to

[`Vector3type`](../Storage/BedrockVectors.md#vector3type)

Coordinates of the search angle.

##### Returns

\{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

###### iterator

> **iterator**: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>

###### length

> **length**: `number` = `result.size`

#### getBiome()

> **getBiome**(`x`, `y`, `z`): `Biome`

Returns the Biome Data from Minecraft-Data lib at the world coordinates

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

#### getBlock()

> **getBlock**(`x`, `y`, `z`): [`BedrockBlock`](BedrockBlock.md#bedrockblock)

Returns the full class of the block at the world coordinates

##### Parameters

###### x

`number`

###### y

`number`

###### z

`number`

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

> **getBlockId**(`x`, `y`, `z`, `l?`): `number`

Returns RuntimeId of the block at the world coordinates

##### Parameters

###### x

`number`

###### y

`number`

###### z

`number`

###### l?

`number` = `0`

Layer of block id

##### Returns

`number`

#### getBlockMetadata()

> **getBlockMetadata**(`x`, `y`, `z`, `l?`): `IndexedBlock`

##### Parameters

###### x

`number`

###### y

`number`

###### z

`number`

###### l?

`number` = `0`

layer of block

##### Returns

`IndexedBlock`

#### getBlocks()

> **getBlocks**(`from`, `to`): \{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

Returns generator with all the blocks in the area.

##### Parameters

###### from

[`Vector3type`](../Storage/BedrockVectors.md#vector3type)

World coordinates of area angle.

###### to

[`Vector3type`](../Storage/BedrockVectors.md#vector3type)

World coordinates of area angle.

##### Returns

\{ `iterator`: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>; `length`: `number`; \}

###### iterator

> **iterator**: `Generator`\<\{ `x`: `any`; `y`: `any`; `z`: `any`; \}, `void`, `unknown`\>

###### length

> **length**: `number`

#### getChunk()

> **getChunk**(`x`, `z`): [`BedrockChunk`](BedrockChunk.md#bedrockchunk)

Returns the BedrockChunk at the specified coordinates.

##### Parameters

###### x

`number`

Chunk X

###### z

`number`

Chunk Z

##### Returns

[`BedrockChunk`](BedrockChunk.md#bedrockchunk)

#### getOrCreateChunk()

> **getOrCreateChunk**(`x`, `z`): [`BedrockChunk`](BedrockChunk.md#bedrockchunk)

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

[`BedrockChunk`](BedrockChunk.md#bedrockchunk)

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

> **init**(`version`): [`BedrockDimension`](#bedrockdimension)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockDimension`](#bedrockdimension)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`init`](BedrockRegistry.md#init)

#### isYInDimensionBounds()

> **isYInDimensionBounds**(`y`): `boolean`

##### Parameters

###### y

`any`

##### Returns

`boolean`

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

#### setBlock()

> **setBlock**(`x`, `y`, `z`, `block`): `void`

Set block at the world coordinates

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

##### Throws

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

#### setChunk()

> **setChunk**(`x`, `z`, `chunk`): `void`

##### Parameters

###### x

`any`

###### z

`any`

###### chunk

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

***

## dimensionIdsType

> **dimensionIdsType** = `0` \| `1` \| `2`

0 - overworld
- 1 - nether
- 2 - the end

### Type Parameters
