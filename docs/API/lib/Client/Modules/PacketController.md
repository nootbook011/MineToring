[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / lib/Client/Modules/PacketController

## PacketController

### Extends

- [`BaseModule`](BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new PacketController**(`bot`): [`PacketController`](#packetcontroller)

##### Parameters

###### bot

`any`

##### Returns

[`PacketController`](#packetcontroller)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`constructor`](BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`bot`](BaseModule.md#bot)

#### name

> `static` **name**: `string` = `"BaseModule"`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`name`](BaseModule.md#name)

### Methods

#### listeners()

> **listeners**(): ((...`args`) => `void`)[]

##### Returns

((...`args`) => `void`)[]

#### off()

> **off**(`name`, `callback`): `void`

##### Parameters

###### name

`any`

###### callback

`any`

##### Returns

`void`

#### on()

> **on**(`name`, `callback`): `void`

##### Parameters

###### name

`any`

###### callback

`any`

##### Returns

`void`

#### once()

> **once**(`name`, `callback`): `void`

##### Parameters

###### name

`any`

###### callback

`any`

##### Returns

`void`

#### queue()

> **queue**(`name`, `data`): `void`

##### Parameters

###### name

`any`

###### data

`any`

##### Returns

`void`

#### write()

> **write**(`name`, `data`): `void`

##### Parameters

###### name

`any`

###### data

`any`

##### Returns

`void`
