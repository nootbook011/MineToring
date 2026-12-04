[**minetoring**](../../../../README.md)

***

[minetoring](../../../../README.md) / lib/Client/Modules/ClientPacketSession/ClientPacketSession

## ClientPacketSession

### Extends

- [`BaseModule`](../BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new ClientPacketSession**(`bot`): [`ClientPacketSession`](#clientpacketsession)

##### Parameters

###### bot

`any`

##### Returns

[`ClientPacketSession`](#clientpacketsession)

##### Inherited from

[`BaseModule`](../BaseModule.md#basemodule).[`constructor`](../BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](../BaseModule.md#basemodule).[`bot`](../BaseModule.md#bot)

#### name

> `static` **name**: `string` = `'clientSession'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Overrides

[`BaseModule`](../BaseModule.md#basemodule).[`name`](../BaseModule.md#name)

### Accessors

#### client

##### Get Signature

> **get** **client**(): [`CustomPClient`](../../CustomPClient.md#custompclient)

###### Returns

[`CustomPClient`](../../CustomPClient.md#custompclient)

### Methods

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### startConnecting()

> **startConnecting**(): `Promise`\<`any`\>

##### Returns

`Promise`\<`any`\>

#### startPacketSession()

> **startPacketSession**(): `Promise`\<`void`\>

##### Returns

`Promise`\<`void`\>

#### startSpawning()

> **startSpawning**(): `Promise`\<`void`\>

##### Returns

`Promise`\<`void`\>
