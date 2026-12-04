[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/Modules/BedrockAttributes

## BedrockAttributes

### Constructors

#### Constructor

> **new BedrockAttributes**(): [`BedrockAttributes`](#bedrockattributes)

##### Returns

[`BedrockAttributes`](#bedrockattributes)

### Properties

#### attributes

> **attributes**: \{ `string`: \{ `max`: `number`; `min`: `number`; `modifiers`: `any`[]; `value`: `number`; \}; \} = `{}`

##### string

> **string**: \{ `max`: `number`; `min`: `number`; `modifiers`: `any`[]; `value`: `number`; \}

###### string.max

> **max**: `number`

###### string.min

> **min**: `number`

###### string.modifiers

> **modifiers**: `any`[]

###### string.value

> **value**: `number`

#### name

> `static` **name**: `string` = `'attributes'`

### Accessors

#### object

##### Get Signature

> **get** **object**(): \{ \}

Returns an object with the attribute names as keys and their values as values, it will remove the "minecraft:" prefix from the keys.

###### Returns

\{ \}

### Methods

#### getAttribute()

> **getAttribute**(`name`): `any`

##### Parameters

###### name

`any`

##### Returns

`any`

#### getValue()

> **getValue**(`name`): `any`

##### Parameters

###### name

`any`

##### Returns

`any`

#### hasModifier()

> **hasModifier**(`attributeName`, `modifierId`): `boolean`

##### Parameters

###### attributeName

`any`

###### modifierId

`any`

##### Returns

`boolean`

#### injector()

> **injector**(`entity`): `void`

##### Parameters

###### entity

`any`

##### Returns

`void`

#### setAttribute()

> **setAttribute**(`attribute`): `void`

##### Parameters

###### attribute

`any`

##### Returns

`void`

#### setValue()

> **setValue**(`name`, `value`): `false` \| \{ `string`: \{ `max`: `number`; `min`: `number`; `modifiers`: `any`[]; `value`: `number`; \}; \}

##### Parameters

###### name

`any`

###### value

`any`

##### Returns

`false` \| \{ `string`: \{ `max`: `number`; `min`: `number`; `modifiers`: `any`[]; `value`: `number`; \}; \}

#### update()

> **update**(`attributes`): `void`

##### Parameters

###### attributes

\[\{ `name`: `string`; \}\]

##### Returns

`void`
