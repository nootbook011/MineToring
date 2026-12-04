[**minetoring**](../../../../README.md)

***

[minetoring](../../../../README.md) / lib/Client/Modules/ClientPacketSession/BlobsManager

## BlobsManager

### Constructors

#### Constructor

> **new BlobsManager**(): [`BlobsManager`](#blobsmanager)

##### Returns

[`BlobsManager`](#blobsmanager)

### Properties

#### events

> **events**: `EventEmitter`\<`any`\>

#### hashMap

> **hashMap**: `Map`\<`bigint`, `Buffer`\<`ArrayBufferLike`\>\>

### Methods

#### clear()

> **clear**(): `void`

##### Returns

`void`

#### delete()

> **delete**(`hash`): `boolean`

##### Parameters

###### hash

`any`

##### Returns

`boolean`

#### get()

> **get**(`hash`): `Buffer`\<`ArrayBufferLike`\>

##### Parameters

###### hash

`any`

##### Returns

`Buffer`\<`ArrayBufferLike`\>

#### has()

> **has**(`hash`): `boolean`

##### Parameters

###### hash

`any`

##### Returns

`boolean`

#### injector()

> **injector**(`bot`): `void`

##### Parameters

###### bot

`any`

##### Returns

`void`

#### query()

> **query**(`hash`, `callback`): `void`

##### Parameters

###### hash

`any`

###### callback

`any`

##### Returns

`void`

#### set()

> **set**(`hash`, `data`): `void`

##### Parameters

###### hash

`any`

###### data

`any`

##### Returns

`void`
