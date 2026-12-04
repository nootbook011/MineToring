[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / lib/Client/Modules/LoginPacketManager

## LoginPacketManager

### Extends

- [`BaseModule`](BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new LoginPacketManager**(`bot`): [`LoginPacketManager`](#loginpacketmanager)

##### Parameters

###### bot

`any`

##### Returns

[`LoginPacketManager`](#loginpacketmanager)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`constructor`](BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](BaseModule.md#basemodule).[`bot`](BaseModule.md#bot)

#### name

> `static` **name**: `string` = `'loginManager'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Overrides

[`BaseModule`](BaseModule.md#basemodule).[`name`](BaseModule.md#name)

### Accessors

#### loginPacket

##### Get Signature

> **get** **loginPacket**(): \{ \}

###### Returns

\{ \}

### Methods

#### loadSkin()

> **loadSkin**(`skin`): `void`

##### Parameters

###### skin

[`BedrockSkin`](../../Storage/BedrockSkin.md#bedrockskin)

##### Returns

`void`
