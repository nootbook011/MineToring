[**minetoring**](../../../../../README.md)

***

[minetoring](../../../../../README.md) / lib/Client/Modules/PhysicsModule/Physics/PhysicsEngine

## BedrockPhysicsEngine

### Constructors

#### Constructor

> **new BedrockPhysicsEngine**(`bot`, `inputFlagsController`): [`BedrockPhysicsEngine`](#bedrockphysicsengine)

##### Parameters

###### bot

`any`

###### inputFlagsController

`any`

##### Returns

[`BedrockPhysicsEngine`](#bedrockphysicsengine)

### Properties

#### accel

> **accel**: `number` = `0.0`

#### bot

> **bot**: [`BedrockBot`](../../../BedrockBot.md#bedrockbot)

#### inertia

> **inertia**: `number` = `0.0`

#### inputFlagsController

> **inputFlagsController**: [`InputFlagsController`](InputFlags.md#inputflagscontroller)

### Methods

#### getPlayerBB()

> **getPlayerBB**(): [`AABB`](aabb.md#aabb)

##### Returns

[`AABB`](aabb.md#aabb)

#### getSurroundingBBs()

> **getSurroundingBBs**(`queryBB`, `dimension`): [`AABB`](aabb.md#aabb)[]

##### Parameters

###### queryBB

`any`

###### dimension

`any`

##### Returns

[`AABB`](aabb.md#aabb)[]

#### resetVelocityData()

> **resetVelocityData**(): `void`

##### Returns

`void`

#### simulatePlayer()

> **simulatePlayer**(): `void`

##### Returns

`void`
