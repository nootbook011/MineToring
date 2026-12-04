[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / codecs/Network/subchunk

## SubChunkBlocksEntityCodec

### Constructors

#### Constructor

> **new SubChunkBlocksEntityCodec**(): [`SubChunkBlocksEntityCodec`](#subchunkblocksentitycodec)

##### Returns

[`SubChunkBlocksEntityCodec`](#subchunkblocksentitycodec)

### Methods

#### decode()

> `static` **decode**(`payload`, `BSubChunk`): `boolean`

##### Parameters

###### payload

`any`

###### BSubChunk

`any`

##### Returns

`boolean`

***

## SubChunkCodec

### Constructors

#### Constructor

> **new SubChunkCodec**(): [`SubChunkCodec`](#subchunkcodec)

##### Returns

[`SubChunkCodec`](#subchunkcodec)

### Methods

#### decode()

> `static` **decode**(`payload`, `BSubChunk`): `boolean`

##### Parameters

###### payload

`any`

###### BSubChunk

`any`

##### Returns

`boolean`

#### decodeV9()

> `static` **decodeV9**(`stream`, `BSubChunk`): `boolean`

##### Parameters

###### stream

`any`

###### BSubChunk

`any`

##### Returns

`boolean`

#### encode()

> `static` **encode**(`version`, `BSubChunk`): `any`

##### Parameters

###### version

`any`

###### BSubChunk

`any`

##### Returns

`any`

#### encodeV9()

> `static` **encodeV9**(`stream`, `BSubChunk`): `any`

##### Parameters

###### stream

`any`

###### BSubChunk

`any`

##### Returns

`any`
