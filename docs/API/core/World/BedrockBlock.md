[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockBlock

## BedrockBlock

### Extends

- [`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies)

### Constructors

#### Constructor

> **new BedrockBlock**(`registryOrVersion`): [`BedrockBlock`](#bedrockblock)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockBlock`](#bedrockblock)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`constructor`](BedrockRegistry.md#constructor)

### Properties

#### id

> **id**: `number` = `0`

#### nbt

> **nbt**: \{ \} = `{}`

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`plugins`](BedrockRegistry.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`registry`](BedrockRegistry.md#registry)

#### secondLayerId

> **secondLayerId**: `number` = `0`

#### stateId

> **stateId**: `any` = `undefined`

### Accessors

#### metadata

##### Get Signature

> **get** **metadata**(): `IndexedBlock`

###### Returns

`IndexedBlock`

#### name

##### Get Signature

> **get** **name**(): `string`

###### Returns

`string`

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

#### runtimeId

##### Get Signature

> **get** **runtimeId**(): `any`

###### Returns

`any`

#### secondLayerMetadata

##### Get Signature

> **get** **secondLayerMetadata**(): `IndexedBlock`

###### Returns

`IndexedBlock`

#### secondLayerRuntimeId

##### Get Signature

> **get** **secondLayerRuntimeId**(): `any`

###### Returns

`any`

#### states

##### Get Signature

> **get** **states**(): `object`

###### Returns

`object`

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

> **create**(`id`, `secondLayerId`, `nbt`, `isRuntime?`): [`BedrockBlock`](#bedrockblock)

##### Parameters

###### id

`any`

###### secondLayerId

`any`

###### nbt

`any`

###### isRuntime?

`boolean` = `false`

##### Returns

[`BedrockBlock`](#bedrockblock)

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

> **init**(`version`): [`BedrockBlock`](#bedrockblock)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockBlock`](#bedrockblock)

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

#### copyFrom()

> `static` **copyFrom**(`Block`): [`BedrockBlock`](#bedrockblock)

##### Parameters

###### Block

`any`

##### Returns

[`BedrockBlock`](#bedrockblock)
