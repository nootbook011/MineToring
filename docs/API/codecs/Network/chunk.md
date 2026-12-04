[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / codecs/Network/chunk

## ChunkBiomesCodec

### Constructors

#### Constructor

> **new ChunkBiomesCodec**(): [`ChunkBiomesCodec`](#chunkbiomescodec)

##### Returns

[`ChunkBiomesCodec`](#chunkbiomescodec)

### Methods

#### decode()

> `static` **decode**(`payload`, `BChunk`): `boolean`

##### Parameters

###### payload

`any`

###### BChunk

`any`

##### Returns

`boolean`

#### encode()

> `static` **encode**(`BChunk`): `Buffer`\<`ArrayBuffer`\>

##### Parameters

###### BChunk

`any`

##### Returns

`Buffer`\<`ArrayBuffer`\>

***

## ChunkBorderBlocksCodec

### Constructors

#### Constructor

> **new ChunkBorderBlocksCodec**(): [`ChunkBorderBlocksCodec`](#chunkborderblockscodec)

##### Returns

[`ChunkBorderBlocksCodec`](#chunkborderblockscodec)

### Methods

#### decode()

> `static` **decode**(`payload`): `false` \| `number`[]

##### Parameters

###### payload

`any`

##### Returns

`false` \| `number`[]

#### encode()

> `static` **encode**(`data`): `Buffer`\<`ArrayBuffer`\>

##### Parameters

###### data

`any`

##### Returns

`Buffer`\<`ArrayBuffer`\>
