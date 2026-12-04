[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/World/BedrockWorld

## BedrockWorld

BedrockWorld

### Extends

- [`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies)

### Constructors

#### Constructor

> **new BedrockWorld**(`registryOrVersion`): [`BedrockWorld`](#bedrockworld)

Accepts a `BedrockRegistry` class or a string containing the game version for which the registry class is being created.

##### Parameters

###### registryOrVersion

`string` \| [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry)

A ready-made register or string of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockWorld`](#bedrockworld)

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`constructor`](BedrockRegistry.md#constructor)

### Properties

#### dimensions

> **dimensions**: [`BedrockDimension`](BedrockDimension.md#bedrockdimension)[] = `[]`

An array containing the classes of known world dimensions. In vanilla, there are up to 3–4 dimensions. Dimension indexes correspond to their game IDs.

#### entities

> **entities**: [`BedrockEntities`](Entities/BedrockEntities.md#bedrockentities)

Contains a map class that stores classes of known entities in the world. Provides access by the runtime and unique IDs of entities. Access to players is provided by username.

#### events

> **events**: `EventEmitter`\<`any`\>

#### experiments

> **experiments**: \{ \} = `{}`

#### gamerules

> **gamerules**: \{ \} = `{}`

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`plugins`](BedrockRegistry.md#plugins)

#### registry

> **registry**: [`BedrockRegistry`](BedrockRegistry.md#bedrockregistry) & `IndexedData`

Register with game data from `minecraft-data`

##### Inherited from

[`BedrockDependencies`](BedrockRegistry.md#bedrockdependencies).[`registry`](BedrockRegistry.md#registry)

#### settings

> **settings**: \{ `defaultGamemode?`: `number`; `difficulty?`: `number`; `generator?`: `number`; `hardcore?`: `boolean`; `name?`: `string`; `seed?`: `string`; `spawnpoint?`: [`Vector3type`](../Storage/BedrockVectors.md#vector3type); \} = `{}`

An object containing the game world settings.

Default settings are applied after `.create()` method.

##### defaultGamemode?

> `optional` **defaultGamemode?**: `number`

##### difficulty?

> `optional` **difficulty?**: `number`

##### generator?

> `optional` **generator?**: `number`

##### hardcore?

> `optional` **hardcore?**: `boolean`

##### name?

> `optional` **name?**: `string`

##### seed?

> `optional` **seed?**: `string`

##### spawnpoint?

> `optional` **spawnpoint?**: [`Vector3type`](../Storage/BedrockVectors.md#vector3type)

### Accessors

#### players

##### Get Signature

> **get** **players**(): `Map`\<`string`, [`BedrockPlayer`](Entities/BedrockPlayer.md#bedrockplayer)\>

Returns a map of the players who are loaded into the world; the keys are the username of the corresponding player.

###### Returns

`Map`\<`string`, [`BedrockPlayer`](Entities/BedrockPlayer.md#bedrockplayer)\>

#### rain

##### Get Signature

> **get** **rain**(): `boolean`

returns `true` if it is raining in the world; otherwise, `false`.

###### Returns

`boolean`

##### Set Signature

> **set** **rain**(`value`): `void`

accepts a Boolean value and emits the `changeRain` event.

###### Parameters

###### value

`boolean`

###### Returns

`void`

#### thunder

##### Get Signature

> **get** **thunder**(): `boolean`

returns `true` if there is a thunderstorm in the world; otherwise, `false`.

###### Returns

`boolean`

##### Set Signature

> **set** **thunder**(`value`): `void`

accepts a Boolean value and emits the `changeThunder` event.

###### Parameters

###### value

`boolean`

###### Returns

`void`

#### time

##### Get Signature

> **get** **time**(): `number`

returns the current time in ticks since the world was created.

###### Returns

`number`

##### Set Signature

> **set** **time**(`value`): `void`

accepts any numeric value and emits the `time` event.

###### Parameters

###### value

`number`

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

#### addEntity()

> **addEntity**(`entity`): [`EntitiesType`](#entitiestype)

Adds an entity class to the world and emits an event.

##### Parameters

###### entity

[`EntitiesType`](#entitiestype)

Class of the entity.

- If it a `BedrockPlayer` instance emit `newPlayer` event.
- If it a `BedrockItemEntity` instance emit `newItem` event.
- Otherwise emits the `newEntity` event.

##### Returns

[`EntitiesType`](#entitiestype)

#### create()

> **create**(`settings?`): [`BedrockWorld`](#bedrockworld)

Initializes the world's default settings and accepts custom settings.

Before calling this method, make sure the class registry has been initialized.

##### Parameters

###### settings?

\{ \}

World settings that will be merged with the default settings.

##### Returns

[`BedrockWorld`](#bedrockworld)

##### Throws

TypeError - If the registry has not been initialized at the time of execution.

#### createDimension()

> **createDimension**(`id`): [`BedrockDimension`](BedrockDimension.md#bedrockdimension)

Creates a new dimension with the specified ID. Emits the `dimensionCreate` event.

##### Parameters

###### id

[`dimensionIdsType`](BedrockDimension.md#dimensionidstype)

Dimension ID.

##### Returns

[`BedrockDimension`](BedrockDimension.md#bedrockdimension)

#### despawnEntity()

> **despawnEntity**(`entity`): `void`

Removes an entity from the world, calls its `.despawn` method, and emits the `entityDespawn` event.

##### Parameters

###### entity

[`EntitiesType`](#entitiestype)

##### Returns

`void`

#### getDimension()

> **getDimension**(`id`): [`BedrockDimension`](BedrockDimension.md#bedrockdimension)

Returns a dimension by ID.

##### Parameters

###### id

[`dimensionIdsType`](BedrockDimension.md#dimensionidstype)

Dimension ID.

##### Returns

[`BedrockDimension`](BedrockDimension.md#bedrockdimension)

#### getEntityByRuntimeId()

> **getEntityByRuntimeId**(`runtimeId`): [`EntitiesType`](#entitiestype)

Returns an entity by its RuntimeId in the world.

##### Parameters

###### runtimeId

`any`

##### Returns

[`EntitiesType`](#entitiestype)

#### getEntityByUniqueId()

> **getEntityByUniqueId**(`uniqueId`): [`EntitiesType`](#entitiestype)

Returns an entity by its UniqueId in the world.

##### Parameters

###### uniqueId

`any`

##### Returns

[`EntitiesType`](#entitiestype)

#### getOrCreateDimension()

> **getOrCreateDimension**(`id`): [`BedrockDimension`](BedrockDimension.md#bedrockdimension)

gets the dimension by its id, if the dimension does not exist, it will create a new one and return it.

##### Parameters

###### id

[`dimensionIdsType`](BedrockDimension.md#dimensionidstype)

Dimension ID.

##### Returns

[`BedrockDimension`](BedrockDimension.md#bedrockdimension)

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

#### getPlayer()

> **getPlayer**(`username`): [`BedrockPlayer`](Entities/BedrockPlayer.md#bedrockplayer)

##### Parameters

###### username

`any`

##### Returns

[`BedrockPlayer`](Entities/BedrockPlayer.md#bedrockplayer)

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

> **init**(`version`): [`BedrockWorld`](#bedrockworld)

Initializes the `BedrockRegistry` class in `.registry` for the specified game version.

##### Parameters

###### version

`string`

String of the game version.

**Important:** versions of the game **without their own protocol versions** are **not supported**.
Please specify the **exact version** in which the corresponding **protocol was added.**
- **Example:** `1.21.51` > `1.21.50` (Protocol **766**)

##### Returns

[`BedrockWorld`](#bedrockworld)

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

#### setDimension()

> **setDimension**(`id`, `dimension`): [`BedrockDimension`](BedrockDimension.md#bedrockdimension)

Sets a dimension in the world under the given ID.

##### Parameters

###### id

[`dimensionIdsType`](BedrockDimension.md#dimensionidstype)

Dimension ID.

###### dimension

[`BedrockDimension`](BedrockDimension.md#bedrockdimension)

##### Returns

[`BedrockDimension`](BedrockDimension.md#bedrockdimension)

##### Throws

TypeError - If `dimension` is not an instance of, or does not inherit from, the `BedrockDimension` class.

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

#### updateExperiments()

> **updateExperiments**(`experimentsInput`): `void`

Merges the incoming object with the existing one. Emits the `experiments` event.

##### Parameters

###### experimentsInput

`Record`\<`string`, `any`\>

##### Returns

`void`

#### updateGamerules()

> **updateGamerules**(`gamerulesInput`): `void`

Merges the incoming object with the existing one. Emits the `gamerules` event.

##### Parameters

###### gamerulesInput

`Record`\<`string`, `any`\>

##### Returns

`void`

#### updateSettings()

> **updateSettings**(`settingsInput`): `void`

Merges the incoming object with the existing one. Emits the `settings` event.

##### Parameters

###### settingsInput

`Record`\<`string`, `any`\>

##### Returns

`void`

***

## EntitiesType

> **EntitiesType** = [`BedrockEntity`](Entities/BedrockEntity.md#bedrockentity) \| [`BedrockPlayer`](Entities/BedrockPlayer.md#bedrockplayer) \| [`BedrockItemEntity`](Entities/BedrockItemEntity.md#bedrockitementity)

### Type Parameters

***

## dimensionIdsType

Re-exports [dimensionIdsType](BedrockDimension.md#dimensionidstype)
