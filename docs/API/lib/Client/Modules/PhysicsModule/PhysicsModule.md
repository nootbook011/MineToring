[**minetoring**](../../../../README.md)

***

[minetoring](../../../../README.md) / lib/Client/Modules/PhysicsModule/PhysicsModule

# MovementController

## Constructors

### Constructor

> **new MovementController**(): [`MovementController`](#movementcontroller)

**Returns**: [`MovementController`](#movementcontroller)

## Properties

### back

> **back**: `boolean` = `false`

### forward

> **forward**: `boolean` = `false`

### jump

> **jump**: `boolean` = `false`

### left

> **left**: `boolean` = `false`

### right

> **right**: `boolean` = `false`

### sneak

> **sneak**: `boolean` = `false`

### sprint

> **sprint**: `boolean` = `false`

***

# PhysicsModule

## Extends

- [`BaseModule`](../BaseModule.md#basemodule)

## Constructors

### Constructor

> **new PhysicsModule**(`bot`): [`PhysicsModule`](#physicsmodule)

**Parameters**:

- bot (`any`)

**Returns**: [`PhysicsModule`](#physicsmodule)

**Inherited from**: [`BaseModule`](../BaseModule.md#constructorbasemodule)

## Properties

### bot

> **bot**: [`BedrockBot`](../../BedrockBot.md#bedrockbot)

**Inherited from**: [`bot`](../SkinManager/SkinManager.md#bot)

### inputFlagsController

> **inputFlagsController**: [`InputFlagsController`](Physics/InputFlags.md#inputflagscontroller)

### moveController

> **moveController**: [`MovementController`](#movementcontroller)

### physics

> **physics**: [`BedrockPhysicsEngine`](Physics/PhysicsEngine.md#bedrockphysicsengine)

### ticks

> **ticks**: `bigint` = `0n`

### name

> `static` **name**: `string` = `'physics'`

Name of the plugin, it will be used as the name for access the plugin class in `bot.plugins`

## Methods

### injector()

> **injector**(`bot`): `void`

**Parameters**:

- bot (`any`)

**Returns**: `void`

### isPlayerLoaded()

> **isPlayerLoaded**(): `boolean`

**Returns**: `boolean`

### startPhysics()

> **startPhysics**(): `void`

**Returns**: `void`
