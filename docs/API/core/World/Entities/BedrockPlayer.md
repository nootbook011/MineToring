[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / core/World/Entities/BedrockPlayer

## BedrockPlayer

### Extends

- [`BedrockEntity`](BedrockEntity.md#bedrockentity)

### Constructors

#### Constructor

> **new BedrockPlayer**(`registryOrVersion`): [`BedrockPlayer`](#bedrockplayer)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](../BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockPlayer`](#bedrockplayer)

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`constructor`](BedrockEntity.md#constructor)

### Properties

#### abilities

> **abilities**: \{ \} = `{}`

#### events

> **events**: `EventEmitter`\<`any`\>

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`events`](BedrockEntity.md#events)

#### headYaw

> **headYaw**: `number` = `0`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`headYaw`](BedrockEntity.md#headyaw)

#### id

> **id**: `number` = `56`

##### Overrides

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`id`](BedrockEntity.md#id)

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`plugins`](BedrockEntity.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](../BedrockRegistry.md#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`registry`](BedrockEntity.md#registry)

#### runtimeId

> **runtimeId**: `bigint` = `0n`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`runtimeId`](BedrockEntity.md#runtimeid)

#### states

> **states**: \{ \} = `{}`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`states`](BedrockEntity.md#states)

#### uniqueId

> **uniqueId**: `bigint` = `0n`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`uniqueId`](BedrockEntity.md#uniqueid)

#### username

> **username**: `string` = `"Steve"`

#### uuid

> **uuid**: `string` = `""`

### Accessors

#### camera

##### Get Signature

> **get** **camera**(): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

##### Set Signature

> **set** **camera**(`v3`): `void`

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`dimension`](BedrockEntity.md#dimension)

#### gamemode

##### Get Signature

> **get** **gamemode**(): `number`

###### Returns

`number`

##### Set Signature

> **set** **gamemode**(`gamemode`): `void`

###### Parameters

###### gamemode

`number`

###### Returns

`void`

#### isLoaded

##### Get Signature

> **get** **isLoaded**(): `boolean`

###### Returns

`boolean`

#### isValid

##### Get Signature

> **get** **isValid**(): `boolean`

###### Returns

`boolean`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`isValid`](BedrockEntity.md#isvalid)

#### metadata

##### Get Signature

> **get** **metadata**(): `Entity`

###### Returns

`Entity`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`metadata`](BedrockEntity.md#metadata)

#### permission

##### Get Signature

> **get** **permission**(): `number`

###### Returns

`number`

##### Set Signature

> **set** **permission**(`permission`): `void`

###### Parameters

###### permission

`number`

###### Returns

`void`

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`pitch`](BedrockEntity.md#pitch)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`position`](BedrockEntity.md#position)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`roll`](BedrockEntity.md#roll)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`rotation`](BedrockEntity.md#rotation)

#### type

##### Get Signature

> **get** **type**(): `string`

###### Returns

`string`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`type`](BedrockEntity.md#type)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`velocity`](BedrockEntity.md#velocity)

#### version

##### Get Signature

> **get** **version**(): `string`

provides the current version of `.registry` inside the class.

###### Returns

`string`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`version`](BedrockEntity.md#version)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`yaw`](BedrockEntity.md#yaw)

### Methods

#### create()

> **create**(`username`, `uniqueId`, `runtimeId`): [`BedrockPlayer`](#bedrockplayer)

##### Parameters

###### username

`any`

###### uniqueId

`any`

###### runtimeId

`any`

##### Returns

[`BedrockPlayer`](#bedrockplayer)

##### Overrides

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`create`](BedrockEntity.md#create)

#### despawn()

> **despawn**(): `void`

##### Returns

`void`

##### Overrides

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`despawn`](BedrockEntity.md#despawn)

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`getOrLoadPlugin`](BedrockEntity.md#getorloadplugin)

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`getPlugin`](BedrockEntity.md#getplugin)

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`hasPlugin`](BedrockEntity.md#hasplugin)

#### init()

> **init**(`version`): [`BedrockPlayer`](#bedrockplayer)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockPlayer`](#bedrockplayer)

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`init`](BedrockEntity.md#init)

#### leave()

> **leave**(): `void`

##### Returns

`void`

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`loadPlugin`](BedrockEntity.md#loadplugin)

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`loadPlugins`](BedrockEntity.md#loadplugins)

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

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`unloadPlugin`](BedrockEntity.md#unloadplugin)

#### updateAbilities()

> **updateAbilities**(`abilitiesInput`): `void`

##### Parameters

###### abilitiesInput

`any`

##### Returns

`void`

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`updatePosition`](BedrockEntity.md#updateposition)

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

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`updateRotation`](BedrockEntity.md#updaterotation)

#### updateStates()

> **updateStates**(`statesInput`): `void`

##### Parameters

###### statesInput

`any`

##### Returns

`void`

##### Inherited from

[`BedrockEntity`](BedrockEntity.md#bedrockentity).[`updateStates`](BedrockEntity.md#updatestates)
