[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / lib/Client/Modules/ActionsModule

## ActionsModule

### Extends

- [`BaseModule`](BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new ActionsModule**(`bot`): [`ActionsModule`](#actionsmodule)

##### Parameters

###### bot

`any`

##### Returns

[`ActionsModule`](#actionsmodule)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`constructor`](BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`bot`](BaseModule.md#bot)

#### name

> `static` **name**: `string` = `'actions'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Overrides

[`BaseModule`](BaseModule.md#basemodule).[`name`](BaseModule.md#name)

### Accessors

#### protocol

##### Get Signature

> **get** **protocol**(): [`BedrockProtocolIO`](../../BedrockProtocolIO.md#bedrockprotocolio)

###### Returns

[`BedrockProtocolIO`](../../BedrockProtocolIO.md#bedrockprotocolio)

### Methods

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### look()

> **look**(`yaw`, `pitch`, `speed?`): `Promise`\<`any`\>

Smoothly changes the `yaw` and `pitch` parameters in `bot.player`, which will eventually become the requested values.

- Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.

##### Parameters

###### yaw

`number`

Requested yaw for bots player.

###### pitch

`number`

Requested pitch for bots player.

###### speed?

`number` = `0`

Determines how fast the parameters will change, if 0, then the values will be set immediately.

##### Returns

`Promise`\<`any`\>

#### lookAt()

> **lookAt**(`targetV3`, `speed?`): `Promise`\<`void`\>

Directs the bot's rotation to the requested Vector3 with the specified rotation speed

- Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.

##### Parameters

###### targetV3

[`Vector3type`](../../../core/Storage/BedrockVectors.md#vector3type)

###### speed?

`number` = `0`

if 0, then the values will be set immediately.

##### Returns

`Promise`\<`void`\>

#### move()

> **move**(`ticks`, `controllerKeys`): `Promise`\<`any`\>

Keeps the fields of the bot's `MovementController` object requested in the array for a set number of ticks enabled, then turns them off.

- Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.

##### Parameters

###### ticks

`number`

The number of ticks in which the specified parameters will be enabled.

###### controllerKeys

`any`[]

##### Returns

`Promise`\<`any`\>

#### respawn()

> **respawn**(): `void`

Sends packets to respawn the bots player to the server.

##### Returns

`void`
