[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / core/World/Entities/BedrockEntities

## BedrockEntities

### Constructors

#### Constructor

> **new BedrockEntities**(): [`BedrockEntities`](#bedrockentities)

##### Returns

[`BedrockEntities`](#bedrockentities)

### Properties

#### players

> **players**: `Map`\<`string`, [`BedrockPlayer`](BedrockPlayer.md#bedrockplayer)\>

### Accessors

#### size

##### Get Signature

> **get** **size**(): `number`

###### Returns

`number`

### Methods

#### add()

> **add**(`entity`): `void`

Adds an entity class to the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.

##### Parameters

###### entity

[`EntitiesType`](../BedrockWorld.md#entitiestype)

##### Returns

`void`

##### Throws

TypeError - If `entity` parameter does not inherit `BedrockEntity`.

#### clear()

> **clear**(): `void`

##### Returns

`void`

#### delete()

> **delete**(`entity`): `boolean`

Removes an entity class from the map based on its `runtimeId`, `uniqueID`, and `username` if it is a player.

##### Parameters

###### entity

[`EntitiesType`](../BedrockWorld.md#entitiestype)

##### Returns

`boolean`

##### Throws

TypeError - If `entity` parameter does not inherit `BedrockEntity`.

#### entires()

> **entires**(): `MapIterator`\<\[`string`, [`EntitiesType`](../BedrockWorld.md#entitiestype)\]\>

##### Returns

`MapIterator`\<\[`string`, [`EntitiesType`](../BedrockWorld.md#entitiestype)\]\>

#### forEach()

> **forEach**(`callBack`): `void`

##### Parameters

###### callBack

`any`

##### Returns

`void`

#### getByRuntimeId()

> **getByRuntimeId**(`runtimeId`): [`EntitiesType`](../BedrockWorld.md#entitiestype)

##### Parameters

###### runtimeId

`any`

##### Returns

[`EntitiesType`](../BedrockWorld.md#entitiestype)

#### getByUniqueId()

> **getByUniqueId**(`uniqueId`): [`EntitiesType`](../BedrockWorld.md#entitiestype)

##### Parameters

###### uniqueId

`any`

##### Returns

[`EntitiesType`](../BedrockWorld.md#entitiestype)

#### getByUsername()

> **getByUsername**(`username`): [`BedrockPlayer`](BedrockPlayer.md#bedrockplayer)

##### Parameters

###### username

`any`

##### Returns

[`BedrockPlayer`](BedrockPlayer.md#bedrockplayer)

#### hasByRuntimeId()

> **hasByRuntimeId**(`runtimeId`): `boolean`

##### Parameters

###### runtimeId

`any`

##### Returns

`boolean`

#### hasByUniqueId()

> **hasByUniqueId**(`uniqueId`): `boolean`

##### Parameters

###### uniqueId

`any`

##### Returns

`boolean`

#### hasByUsername()

> **hasByUsername**(`username`): `boolean`

##### Parameters

###### username

`any`

##### Returns

`boolean`

#### runtimeIds()

> **runtimeIds**(): `MapIterator`\<`string`\>

##### Returns

`MapIterator`\<`string`\>

#### uniqueIds()

> **uniqueIds**(): `MapIterator`\<`string`\>

##### Returns

`MapIterator`\<`string`\>

#### usernames()

> **usernames**(): `MapIterator`\<`string`\>

##### Returns

`MapIterator`\<`string`\>

#### values()

> **values**(): `MapIterator`\<[`EntitiesType`](../BedrockWorld.md#entitiestype)\>

##### Returns

`MapIterator`\<[`EntitiesType`](../BedrockWorld.md#entitiestype)\>

***

## EntitiesType

Re-exports [EntitiesType](../BedrockWorld.md#entitiestype)
