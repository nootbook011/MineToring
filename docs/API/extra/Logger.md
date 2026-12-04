[**minetoring**](../README.md)

***

[minetoring](../README.md) / extra/Logger

## Logger

### Constructors

#### Constructor

> **new Logger**(`level?`, `logPath?`, `logName?`): [`Logger`](#logger)

##### Parameters

###### level?

`number` = `0`

###### logPath?

`any` = `undefined`

###### logName?

`string` = `'logFile'`

##### Returns

[`Logger`](#logger)

### Properties

#### level

> **level**: `number` = `-1`

#### LEVELS

> `static` **LEVELS**: `Readonly`\<\{ `debug`: `0`; `error`: `3`; `info`: `1`; `warn`: `2`; \}\>

#### name

> `static` **name**: `string` = `'logger'`

### Accessors

#### logFile

##### Get Signature

> **get** **logFile**(): `any`

###### Returns

`any`

#### logName

##### Get Signature

> **get** **logName**(): `string`

###### Returns

`string`

##### Set Signature

> **set** **logName**(`newName`): `void`

###### Parameters

###### newName

`string`

###### Returns

`void`

#### logPath

##### Get Signature

> **get** **logPath**(): `any`

###### Returns

`any`

##### Set Signature

> **set** **logPath**(`newPath`): `void`

###### Parameters

###### newPath

`any`

###### Returns

`void`

### Methods

#### createLog()

> **createLog**(`type`, `message`, `logLevel?`): `boolean`

##### Parameters

###### type

`any`

###### message

`any`

###### logLevel?

`number` = `-1`

##### Returns

`boolean`

#### print()

> **print**(): `void`

##### Returns

`void`

#### write()

> **write**(): `void`

##### Returns

`void`

***

## LEVELS

> `const` **LEVELS**: `Readonly`\<\{ `debug`: `0`; `error`: `3`; `info`: `1`; `warn`: `2`; \}\>
