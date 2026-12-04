[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / lib/Client/Modules/ChatModule

## ChatModule

### Extends

- [`BaseModule`](BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new ChatModule**(`bot`): [`ChatModule`](#chatmodule)

##### Parameters

###### bot

`any`

##### Returns

[`ChatModule`](#chatmodule)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`constructor`](BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`bot`](BaseModule.md#bot)

#### history

> **history**: \{ `from`: `string`; `text`: `string`; `type`: `string`; \}[] = `undefined`

Server chat history from new to old messages, configured in `bot.options.chatHistorySize`

##### from

> **from**: `string`

##### text

> **text**: `string`

##### type

> **type**: `string`

#### name

> `static` **name**: `string` = `'chat'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Overrides

[`BaseModule`](BaseModule.md#basemodule).[`name`](BaseModule.md#name)

### Accessors

#### historySize

##### Get Signature

> **get** **historySize**(): `number`

###### Returns

`number`

##### Set Signature

> **set** **historySize**(`v`): `void`

###### Parameters

###### v

`number`

###### Returns

`void`

#### protocol

##### Get Signature

> **get** **protocol**(): [`BedrockProtocolIO`](../../BedrockProtocolIO.md#bedrockprotocolio)

###### Returns

[`BedrockProtocolIO`](../../BedrockProtocolIO.md#bedrockprotocolio)

### Methods

#### chat()

> **chat**(`text`): `void`

Sends a message or command from bot. Operator rights may be required to use commands.

##### Parameters

###### text

`string`

##### Returns

`void`

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### parseRaw()

> **parseRaw**(`rawObject`): `string` \| `false`

Processes the client's json rawtext.

##### Parameters

###### rawObject

`Record`\<`string`, `any`\>

##### Returns

`string` \| `false`

##### See

https://wiki.bedrock.dev/text/rawtext

#### send()

> **send**(`text`): `void`

Sends a message or command from bot. Operator rights may be required to use commands.

##### Parameters

###### text

`string`

##### Returns

`void`

#### translateText()

> **translateText**(`text`, `params?`): `string`

Translates the translateId string into readable text with params.
- `multiplayer.player.joined` > `%s joined the game`

##### Parameters

###### text

`string`

###### params?

`string`[] = `[]`

##### Returns

`string`

#### whisper()

> **whisper**(`text`, `target`): `void`

Sends a simple `/w` command with arguments to whisper something to the player.  Remember that the operator and the server can see the whispering.

##### Parameters

###### text

`string`

###### target

[`BedrockPlayer`](../../../core/World/Entities/BedrockPlayer.md#bedrockplayer)

##### Returns

`void`
