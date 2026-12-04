[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/Storage/BedrockVectors

## Vector2

### Constructors

#### Constructor

> **new Vector2**(): [`Vector2`](#vector2)

##### Returns

[`Vector2`](#vector2)

### Methods

#### fromChunk()

> `static` **fromChunk**(`x`, `z`): \{ `x`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

#### isValid()

> `static` **isValid**(`v2`): `boolean`

##### Parameters

###### v2

`any`

##### Returns

`boolean`

#### pack()

> `static` **pack**(`x`, `z`): `bigint`

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

`bigint`

#### packChunk()

> `static` **packChunk**(`x`, `z`): `number`

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

`number`

#### repackChunk()

> `static` **repackChunk**(`packedChunk`, `dx`, `dz`): `bigint`

##### Parameters

###### packedChunk

`any`

###### dx

`any`

###### dz

`any`

##### Returns

`bigint`

#### toChunk()

> `static` **toChunk**(`x`, `z`): \{ `x`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

#### toLocal()

> `static` **toLocal**(`x`, `z`): \{ `x`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

#### unpack()

> `static` **unpack**(`packed`): \{ `x`: `any`; `z`: `any`; \}

##### Parameters

###### packed

`any`

##### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

#### unpackChunk()

> `static` **unpackChunk**(`packed`): \{ `x`: `any`; `z`: `any`; \}

##### Parameters

###### packed

`any`

##### Returns

\{ `x`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### z

> **z**: `any`

#### update()

> `static` **update**(`target`, `x`, `z`): `boolean`

##### Parameters

###### target

`any`

###### x

`any`

###### z

`any`

##### Returns

`boolean`

***

## Vector3

### Constructors

#### Constructor

> **new Vector3**(): [`Vector3`](#vector3)

##### Returns

[`Vector3`](#vector3)

### Methods

#### fromChunk()

> `static` **fromChunk**(`x`, `y`, `z`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### isValid()

> `static` **isValid**(`v3`): `boolean`

##### Parameters

###### v3

`any`

##### Returns

`boolean`

#### pack()

> `static` **pack**(`x`, `y`, `z`): `bigint`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`bigint`

#### packChunk()

> `static` **packChunk**(`x`, `y`, `z`): `number`

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`number`

#### repackChunkToWorld()

> `static` **repackChunkToWorld**(`packedChunk`, `dx`, `dy`, `dz`): `bigint`

##### Parameters

###### packedChunk

`any`

###### dx

`any`

###### dy

`any`

###### dz

`any`

##### Returns

`bigint`

#### toChunk()

> `static` **toChunk**(`x`, `y`, `z`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### toLocal()

> `static` **toLocal**(`x`, `y`, `z`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### unpack()

> `static` **unpack**(`packed`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

##### Parameters

###### packed

`any`

##### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### unpackChunk()

> `static` **unpackChunk**(`packed`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

##### Parameters

###### packed

`any`

##### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

###### x

> **x**: `any`

###### y

> **y**: `any`

###### z

> **z**: `any`

#### update()

> `static` **update**(`target`, `x`, `y`, `z`): `boolean`

##### Parameters

###### target

`any`

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

`boolean`

***

## Vector2type

> **Vector2type** = \{ `x`: `number`; `z`: `number`; \}

### Type Parameters

### Type Declaration

#### x

> **x**: `number`

#### z

> **z**: `number`

***

## Vector3type

> **Vector3type** = \{ `x`: `number`; `y`: `number`; `z`: `number`; \}

### Type Parameters

### Type Declaration

#### x

> **x**: `number`

#### y

> **y**: `number`

#### z

> **z**: `number`

***

## V2()

> **V2**(`x`, `z`): \{ `x`: `any`; `z`: `any`; \}

### Parameters

#### x

`any`

#### z

`any`

### Returns

\{ `x`: `any`; `z`: `any`; \}

#### x

> **x**: `any`

#### z

> **z**: `any`

***

## V3()

> **V3**(`x`, `y`, `z`): \{ `x`: `any`; `y`: `any`; `z`: `any`; \}

### Parameters

#### x

`any`

#### y

`any`

#### z

`any`

### Returns

\{ `x`: `any`; `y`: `any`; `z`: `any`; \}

#### x

> **x**: `any`

#### y

> **y**: `any`

#### z

> **z**: `any`
