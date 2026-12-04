[**minetoring**](../../../README.md)

***

[minetoring](../../../README.md) / lib/Client/Modules/BaseModule

## BaseModule

### Extended by

- [`ActionsModule`](ActionsModule.md#actionsmodule)
- [`ChatModule`](ChatModule.md#chatmodule)
- [`ClientPacketSession`](ClientPacketSession/ClientPacketSession.md#clientpacketsession)
- [`BlobsHandler`](ClientPacketSession/Handlers/blobs.md#blobshandler)
- [`SubChunkHandler`](ClientPacketSession/Handlers/subchunk.md#subchunkhandler)
- [`LoginPacketManager`](LoginPacketManager.md#loginpacketmanager)
- [`PacketController`](PacketController.md#packetcontroller)
- [`PhysicsModule`](PhysicsModule/PhysicsModule.md#physicsmodule)
- [`SkinManager`](SkinManager/SkinManager.md#skinmanager)

### Constructors

#### Constructor

> **new BaseModule**(`bot`): [`BaseModule`](#basemodule)

##### Parameters

###### bot

`any`

##### Returns

[`BaseModule`](#basemodule)

### Properties

#### bot

> **bot**: [`BedrockBot`](../BedrockBot.md#bedrockbot)

#### name

> `static` **name**: `string` = `"BaseModule"`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

***

## BasePlugin

Renames and re-exports [BaseModule](#basemodule)
