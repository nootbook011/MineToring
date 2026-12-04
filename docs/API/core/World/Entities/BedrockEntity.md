[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / core/World/Entities/BedrockEntity

## BedrockEntity

### Extends

- [`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies)

### Extended by

- [`BedrockItemEntity`](BedrockItemEntity.md#bedrockitementity)
- [`BedrockPlayer`](BedrockPlayer.md#bedrockplayer)

### Constructors

#### Constructor

> **new BedrockEntity**(`registryOrVersion`): [`BedrockEntity`](#bedrockentity)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](../BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockEntity`](#bedrockentity)

##### Inherited from

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`constructor`](../BedrockRegistry.md#constructor)

### Properties

#### events

> **events**: `EventEmitter`\<`any`\>

#### headYaw

> **headYaw**: `number` = `0`

#### id

> **id**: `number` = `26`

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`plugins`](../BedrockRegistry.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](../BedrockRegistry.md#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

##### Inherited from

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`registry`](../BedrockRegistry.md#registry)

#### runtimeId

> **runtimeId**: `bigint` = `0n`

#### states

> **states**: \{ \} = `{}`

#### uniqueId

> **uniqueId**: `bigint` = `0n`

### Accessors

#### dimension

##### Get Signature

> **get** **dimension**(): `number`

###### Returns

`number`

##### Set Signature

> **set** **dimension**(`dimension`): `void`

###### Parameters

###### dimension

`number`

###### Returns

`void`

#### isValid

##### Get Signature

> **get** **isValid**(): `boolean`

###### Returns

`boolean`

#### metadata

##### Get Signature

> **get** **metadata**(): `Entity`

###### Returns

`Entity`

#### pitch

##### Get Signature

> **get** **pitch**(): `any`

###### Returns

`any`

##### Set Signature

> **set** **pitch**(`val`): `void`

###### Parameters

###### val

`any`

###### Returns

`void`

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

#### roll

##### Get Signature

> **get** **roll**(): `any`

###### Returns

`any`

##### Set Signature

> **set** **roll**(`val`): `void`

###### Parameters

###### val

`any`

###### Returns

`void`

#### rotation

##### Get Signature

> **get** **rotation**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

##### Set Signature

> **set** **rotation**(`v3`): `void`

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

#### type

##### Get Signature

> **get** **type**(): `string`

###### Returns

`string`

#### velocity

##### Get Signature

> **get** **velocity**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

##### Set Signature

> **set** **velocity**(`v3`): `void`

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

#### version

##### Get Signature

> **get** **version**(): `string`

provides the current version of `.registry` inside the class.

###### Returns

`string`

##### Inherited from

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`version`](../BedrockRegistry.md#version)

#### yaw

##### Get Signature

> **get** **yaw**(): `any`

###### Returns

`any`

##### Set Signature

> **set** **yaw**(`val`): `void`

###### Parameters

###### val

`any`

###### Returns

`void`

### Methods

#### create()

> **create**(`idOrType`, `uniqueId`, `runtimeId`): [`BedrockEntity`](#bedrockentity)

##### Parameters

###### idOrType

`any`

###### uniqueId

`any`

###### runtimeId

`any`

##### Returns

[`BedrockEntity`](#bedrockentity)

#### despawn()

> **despawn**(): `void`

##### Returns

`void`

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`getOrLoadPlugin`](../BedrockRegistry.md#getorloadplugin)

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`getPlugin`](../BedrockRegistry.md#getplugin)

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`hasPlugin`](../BedrockRegistry.md#hasplugin)

#### init()

> **init**(`version`): [`BedrockEntity`](#bedrockentity)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockEntity`](#bedrockentity)

##### Inherited from

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`init`](../BedrockRegistry.md#init)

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`loadPlugin`](../BedrockRegistry.md#loadplugin)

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`loadPlugins`](../BedrockRegistry.md#loadplugins)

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

[`BedrockDependencies`](../BedrockRegistry.md#bedrockdependencies).[`unloadPlugin`](../BedrockRegistry.md#unloadplugin)

#### updatePosition()

> **updatePosition**(`x`, `y`, `z`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`void`

#### updateRotation()

> **updateRotation**(`x`, `y`, `z`): `void`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`void`

#### updateStates()

> **updateStates**(`statesInput`): `void`

##### Parameters

###### statesInput

`any`

##### Returns

`void`
