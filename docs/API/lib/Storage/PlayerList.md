[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / lib/Storage/PlayerList

## PlayerList

### Constructors

#### Constructor

> **new PlayerList**(): [`PlayerList`](#playerlist)

##### Returns

[`PlayerList`](#playerlist)

### Accessors

#### size

##### Get Signature

> **get** **size**(): `number`

###### Returns

`number`

#### uniqueIds

##### Get Signature

> **get** **uniqueIds**(): `MapIterator`\<`string`\>

###### Returns

`MapIterator`\<`string`\>

#### usernames

##### Get Signature

> **get** **usernames**(): `MapIterator`\<`string`\>

###### Returns

`MapIterator`\<`string`\>

#### uuids

##### Get Signature

> **get** **uuids**(): `MapIterator`\<`string`\>

###### Returns

`MapIterator`\<`string`\>

### Methods

#### add()

> **add**(`player`): `void`

##### Parameters

###### player

`any`

##### Returns

`void`

#### clear()

> **clear**(): `void`

##### Returns

`void`

#### delete()

> **delete**(`player`): `boolean`

##### Parameters

###### player

`any`

##### Returns

`boolean`

#### entires()

> **entires**(): `MapIterator`\<\[`string`, [`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)\]\>

##### Returns

`MapIterator`\<\[`string`, [`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)\]\>

#### forEach()

> **forEach**(`callBack`): `void`

##### Parameters

###### callBack

`any`

##### Returns

`void`

#### getByUniqueId()

> **getByUniqueId**(`uniqueId`): [`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

##### Parameters

###### uniqueId

`any`

##### Returns

[`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

#### getByUsername()

> **getByUsername**(`username`): [`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

##### Parameters

###### username

`any`

##### Returns

[`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

#### getByUUID()

> **getByUUID**(`uuid`): [`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

##### Parameters

###### uuid

`any`

##### Returns

[`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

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

#### hasByUUID()

> **hasByUUID**(`uuid`): `boolean`

##### Parameters

###### uuid

`any`

##### Returns

`boolean`

#### values()

> **values**(): `MapIterator`\<[`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)\>

##### Returns

`MapIterator`\<[`BedrockPlayer`](../../core/World/Entities/BedrockPlayer.md#bedrockplayer)\>
