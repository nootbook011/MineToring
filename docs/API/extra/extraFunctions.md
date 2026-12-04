[**minetoring**](../README.md)

***

[minetoring](../README.md) / extra/extraFunctions

## nullEmitter

> `const` **nullEmitter**: `Readonly`\<`NullEmitter`\>

***

## hasData()

> **hasData**(`obj`): `boolean`

### Parameters

#### obj

`any`

### Returns

`boolean`

***

## recurseUpdate()

> **recurseUpdate**(`target`, `source`): `void`

### Parameters

#### target

`any`

#### source

`any`

### Returns

`void`

***

## reverseObject()

> **reverseObject**\<`T`\>(`obj`): \{ \[K in string \| number \| symbol as T\[K\]\]: K \}

### Type Parameters

#### T

`T` *extends* `Record`\<`PropertyKey`, `PropertyKey`\>

### Parameters

#### obj

`T`

### Returns

\{ \[K in string \| number \| symbol as T\[K\]\]: K \}

***

## showValue()

> **showValue**(`val`): `string`

### Parameters

#### val

`any`

### Returns

`string`

***

## sleep()

> **sleep**(`ms`): `Promise`\<`any`\>

### Parameters

#### ms

`any`

### Returns

`Promise`\<`any`\>
