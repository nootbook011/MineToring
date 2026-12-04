[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockRegistry

## BedrockDependencies

### Extends

- [`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins)

### Extended by

- [`BedrockBlock`](BedrockBlock.md#bedrockblock)
- [`BedrockChunk`](BedrockChunk.md#bedrockchunk)
- [`BedrockDimension`](BedrockDimension.md#bedrockdimension)
- [`BedrockItemStack`](BedrockItemStack.md#bedrockitemstack)
- [`BedrockSubChunk`](BedrockSubChunk.md#bedrocksubchunk)
- [`BedrockWorld`](BedrockWorld.md#bedrockworld)
- [`BedrockEntity`](Entities/BedrockEntity.md#bedrockentity)

### Constructors

#### Constructor

> **new BedrockDependencies**(`registryOrVersion`): [`BedrockDependencies`](#bedrockdependencies)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockDependencies`](#bedrockdependencies)

##### Overrides

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`constructor`](../Storage/BedrockPlugins.md#constructor)

### Properties

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`plugins`](../Storage/BedrockPlugins.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

### Accessors

#### version

##### Get Signature

> **get** **version**(): `string`

provides the current version of `.registry` inside the class.

###### Returns

`string`

### Methods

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`getOrLoadPlugin`](../Storage/BedrockPlugins.md#getorloadplugin)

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`getPlugin`](../Storage/BedrockPlugins.md#getplugin)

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`hasPlugin`](../Storage/BedrockPlugins.md#hasplugin)

#### init()

> **init**(`version`): [`BedrockDependencies`](#bedrockdependencies)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockDependencies`](#bedrockdependencies)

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`loadPlugin`](../Storage/BedrockPlugins.md#loadplugin)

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`loadPlugins`](../Storage/BedrockPlugins.md#loadplugins)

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

[`BedrockPlugins`](../Storage/BedrockPlugins.md#bedrockplugins).[`unloadPlugin`](../Storage/BedrockPlugins.md#unloadplugin)

***

## BedrockRegistry

### Constructors

#### Constructor

> **new BedrockRegistry**(`bedrockVersion`): [`BedrockRegistry`](#bedrockregistry)

Initializes the game data from `minecraft-data` and merges it into a class.

##### Parameters

###### bedrockVersion

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockRegistry`](#bedrockregistry)

### Properties

#### blockRuntimeIdsByStateIds

> **blockRuntimeIdsByStateIds**: `any`[] = `[]`

#### blocksByRuntimeId

> **blocksByRuntimeId**: \{ \} = `{}`

#### blockStateIdsByRuntimeId

> **blockStateIdsByRuntimeId**: \{ \} = `{}`

#### items

> **items**: `any`

#### itemsArray

> **itemsArray**: `any`

#### itemsByName

> **itemsByName**: `any`

#### itemsByRuntimeId

> **itemsByRuntimeId**: `any`

### Methods

#### find()

> **find**\<`K`, `T`\>(`callBack`, `field`): `T`[]

##### Type Parameters

###### K

`K` *extends* `string` \| `number` \| `symbol`

###### T

`T` *extends* `any`

##### Parameters

###### callBack

(`value`) => `boolean`

###### field

`K`

##### Returns

`T`[]

#### initBlocks()

> **initBlocks**(`hashGenerator`): `void`

##### Parameters

###### hashGenerator

`any`

##### Returns

`void`

#### loadBlockRuntimeIds()

> **loadBlockRuntimeIds**(`hashGenerator`): `void`

##### Parameters

###### hashGenerator

`any`

##### Returns

`void`

#### loadBlockShapes()

> **loadBlockShapes**(): `any`

##### Returns

`any`

#### loadBlockStates()

> **loadBlockStates**(): `void`

##### Returns

`void`

#### loadItemStates()

> **loadItemStates**(`itemStates`): `void`

##### Parameters

###### itemStates

`any`

##### Returns

`void`

#### writeItemStates()

> **writeItemStates**(): \{ `component_based`: `boolean`; `name`: `string`; `runtime_id`: `any`; \}[]

##### Returns

\{ `component_based`: `boolean`; `name`: `string`; `runtime_id`: `any`; \}[]
