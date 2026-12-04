[**minetoring**](../../../../../README.md)

***

[minetoring](../../../../../README.md) / lib/Client/Modules/ClientPacketSession/Handlers/subchunk

# SubChunkHandler

## Extends

- [`BaseModule`](../../BaseModule.md#basemodule)

## Constructors

### Constructor

> **new SubChunkHandler**(`bot`): [`SubChunkHandler`](#subchunkhandler)

**Parameters**:

- bot (`any`)

**Returns**: [`SubChunkHandler`](#subchunkhandler)

**Inherited from**: [`BaseModule`](../../BaseModule.md#constructorbasemodule)

## Properties

### bot

> **bot**: [`BedrockBot`](../../../BedrockBot.md#bedrockbot)

**Inherited from**: [`bot`](../../BaseModule.md#bot)

### loadQueue

> **loadQueue**: [`Thread`](../../../../../extra/Thread.md#thread)

### name

> `static` **name**: `string` = `"BaseModule"`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

**Inherited from**: [`name`](../../BaseModule.md#name)

## Methods

### injector()

> **injector**(`bot`): `void`

**Parameters**:

- bot (`any`)

**Returns**: `void`

### startCollectChunks()

> **startCollectChunks**(): `void`

**Returns**: `void`

### startRequestSubChunks()

> **startRequestSubChunks**(): `void`

**Returns**: `void`
