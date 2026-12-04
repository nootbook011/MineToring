[**minetoring**](../../../../../README.md)

***

[minetoring](../../../../../README.md) / lib/Client/Modules/ClientPacketSession/Handlers/blobs

## BlobsHandler

### Extends

- [`BaseModule`](../../BaseModule.md#basemodule)

### Constructors

#### Constructor

> **new BlobsHandler**(`bot`): [`BlobsHandler`](#blobshandler)

##### Parameters

###### bot

`any`

##### Returns

[`BlobsHandler`](#blobshandler)

##### Inherited from

[`BaseModule`](../../BaseModule.md#basemodule).[`constructor`](../../BaseModule.md#constructor)

### Properties

#### bot

> **bot**: [`BedrockBot`](../../../BedrockBot.md#bedrockbot)

##### Inherited from

[`BaseModule`](../../BaseModule.md#basemodule).[`bot`](../../BaseModule.md#bot)

#### have

> **have**: `any`[] = `[]`

#### missing

> **missing**: `any`[] = `[]`

#### name

> `static` **name**: `string` = `"BaseModule"`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

##### Inherited from

[`BaseModule`](../../BaseModule.md#basemodule).[`name`](../../BaseModule.md#name)

### Accessors

#### hashMap

##### Get Signature

> **get** **hashMap**(): [`BlobsManager`](../BlobsManager.md#blobsmanager)

###### Returns

[`BlobsManager`](../BlobsManager.md#blobsmanager)

### Methods

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### resetCache()

> **resetCache**(): `void`

##### Returns

`void`

#### startCollectChunks()

> **startCollectChunks**(): `void`

##### Returns

`void`

#### startRequestBlobs()

> **startRequestBlobs**(): `void`

##### Returns

`void`
