[**minetoring**](../../../../../README.md)

***

[minetoring](../../../../../README.md) / lib/Client/Modules/PhysicsModule/Physics/aabb

## AABB

### Constructors

#### Constructor

> **new AABB**(`x0`, `y0`, `z0`, `x1`, `y1`, `z1`): [`AABB`](#aabb)

##### Parameters

###### x0

`any`

###### y0

`any`

###### z0

`any`

###### x1

`any`

###### y1

`any`

###### z1

`any`

##### Returns

[`AABB`](#aabb)

### Properties

#### maxX

> **maxX**: `any`

#### maxY

> **maxY**: `any`

#### maxZ

> **maxZ**: `any`

#### minX

> **minX**: `any`

#### minY

> **minY**: `any`

#### minZ

> **minZ**: `any`

### Methods

#### clone()

> **clone**(): [`AABB`](#aabb)

##### Returns

[`AABB`](#aabb)

#### computeOffsetX()

> **computeOffsetX**(`other`, `offsetX`): `any`

##### Parameters

###### other

`any`

###### offsetX

`any`

##### Returns

`any`

#### computeOffsetY()

> **computeOffsetY**(`other`, `offsetY`): `any`

##### Parameters

###### other

`any`

###### offsetY

`any`

##### Returns

`any`

#### computeOffsetZ()

> **computeOffsetZ**(`other`, `offsetZ`): `any`

##### Parameters

###### other

`any`

###### offsetZ

`any`

##### Returns

`any`

#### contract()

> **contract**(`x`, `y`, `z`): [`AABB`](#aabb)

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

[`AABB`](#aabb)

#### expand()

> **expand**(`x`, `y`, `z`): [`AABB`](#aabb)

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

[`AABB`](#aabb)

#### extend()

> **extend**(`dx`, `dy`, `dz`): [`AABB`](#aabb)

##### Parameters

###### dx

`any`

###### dy

`any`

###### dz

`any`

##### Returns

[`AABB`](#aabb)

#### floor()

> **floor**(): [`AABB`](#aabb)

##### Returns

[`AABB`](#aabb)

#### intersects()

> **intersects**(`other`): `boolean`

##### Parameters

###### other

`any`

##### Returns

`boolean`

#### offset()

> **offset**(`x`, `y`, `z`): [`AABB`](#aabb)

##### Parameters

###### x

`any`

###### y

`any`

###### z

`any`

##### Returns

[`AABB`](#aabb)

#### fromBedrock()

> `static` **fromBedrock**(`cx`, `cy`, `cz`, `sx`, `sy`, `sz`): [`AABB`](#aabb)

##### Parameters

###### cx

`any`

###### cy

`any`

###### cz

`any`

###### sx

`any`

###### sy

`any`

###### sz

`any`

##### Returns

[`AABB`](#aabb)
