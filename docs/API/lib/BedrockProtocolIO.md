[**minetoring**](../README.md)

***

[minetoring](../README.md) / lib/BedrockProtocolIO

## BedrockProtocolIO

### Constructors

#### Constructor

> **new BedrockProtocolIO**(`packets`): [`BedrockProtocolIO`](#bedrockprotocolio)

##### Parameters

###### packets

`any`

##### Returns

[`BedrockProtocolIO`](#bedrockprotocolio)

### Properties

#### packets

> **packets**: [`PacketController`](Client/Modules/PacketController.md#packetcontroller)

#### packetsBuilders

> **packetsBuilders**: `Map`\<`any`, `any`\>

#### packetsHandlers

> **packetsHandlers**: `Map`\<`any`, `any`\>

### Methods

#### build()

> **build**(`name`, `ctx`): `any`

##### Parameters

###### name

`any`

###### ctx

`any`

##### Returns

`any`

#### getBuilder()

> **getBuilder**(`packet`): `any`

##### Parameters

###### packet

`any`

##### Returns

`any`

#### getHandler()

> **getHandler**(`packet`): `any`

##### Parameters

###### packet

`any`

##### Returns

`any`

#### handle()

> **handle**(`name`, `packet`): `any`

##### Parameters

###### name

`string`

###### packet

`Record`\<`string`, `any`\>

##### Returns

`any`

#### loadBuilder()

> **loadBuilder**(`packet`, `builder`): `any`

##### Parameters

###### packet

`any`

###### builder

`any`

##### Returns

`any`

#### loadHandler()

> **loadHandler**(`packet`, `handler`): `any`

##### Parameters

###### packet

`any`

###### handler

`any`

##### Returns

`any`

#### send()

> **send**(`name`, `ctx`): `void`

##### Parameters

###### name

`any`

###### ctx

`any`

##### Returns

`void`
