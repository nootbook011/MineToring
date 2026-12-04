[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / core/Storage/constants

## dimensions

### Enumeration Members

#### nether

> **nether**: `1`

#### overworld

> **overworld**: `0`

#### the\_end

> **the\_end**: `2`

***

## dimensionsById

### Enumeration Members

#### 0

> **0**: `"overworld"`

#### 1

> **1**: `"nether"`

#### 2

> **2**: `"the_end"`

***

## gameModes

### Enumeration Members

#### adventure

> **adventure**: `2`

#### creative

> **creative**: `1`

#### creative\_spectator

> **creative\_spectator**: `4`

#### fallback

> **fallback**: `5`

#### spectator

> **spectator**: `6`

#### survival

> **survival**: `0`

#### survival\_spectator

> **survival\_spectator**: `3`

***

## gameModesById

### Enumeration Members

#### 0

> **0**: `"survival"`

#### 1

> **1**: `"creative"`

#### 2

> **2**: `"adventure"`

#### 3

> **3**: `"survival_spectator"`

#### 4

> **4**: `"creative_spectator"`

#### 5

> **5**: `"fallback"`

#### 6

> **6**: `"spectator"`

***

## permissionLevels

### Enumeration Members

#### custom

> **custom**: `3`

#### member

> **member**: `1`

#### operator

> **operator**: `2`

#### visitor

> **visitor**: `0`

***

## permissionLevelsById

### Enumeration Members

#### 0

> **0**: `"visitor"`

#### 1

> **1**: `"member"`

#### 2

> **2**: `"operator"`

#### 3

> **3**: `"custom"`

***

## ~~DIMENSIONS~~

> `const` **DIMENSIONS**: \{ `nether`: `1`; `overworld`: `0`; `reverse`: `Readonly`\<\{ `0`: `"overworld"`; `1`: `"nether"`; `2`: `"the_end"`; \}\>; `the_end`: `2`; \}

### Type Declaration

#### ~~nether~~

> **nether**: `1` = `1`

#### ~~overworld~~

> **overworld**: `0` = `0`

#### ~~reverse~~

> **reverse**: `Readonly`\<\{ `0`: `"overworld"`; `1`: `"nether"`; `2`: `"the_end"`; \}\> = `dimensionsById`

#### ~~the\_end~~

> **the\_end**: `2` = `2`

### Deprecated

use `dimensions` and `dimensionsById`

***

## DIMENSIONS\_DATA

> `const` **DIMENSIONS\_DATA**: \{ `maxCY`: `number`; `minCY`: `number`; \}[]

### Type Declaration

#### maxCY

> **maxCY**: `number` = `19`

#### minCY

> **minCY**: `number` = `-4`

***

## ~~GAMEMODES~~

> `const` **GAMEMODES**: \{ `adventure`: `2`; `creative`: `1`; `creative_spectator`: `4`; `fallback`: `5`; `reverse`: `Readonly`\<\{ `0`: `"survival"`; `1`: `"creative"`; `2`: `"adventure"`; `3`: `"survival_spectator"`; `4`: `"creative_spectator"`; `5`: `"fallback"`; `6`: `"spectator"`; \}\>; `spectator`: `6`; `survival`: `0`; `survival_spectator`: `3`; \}

### Type Declaration

#### ~~adventure~~

> **adventure**: `2` = `2`

#### ~~creative~~

> **creative**: `1` = `1`

#### ~~creative\_spectator~~

> **creative\_spectator**: `4` = `4`

#### ~~fallback~~

> **fallback**: `5` = `5`

#### ~~reverse~~

> **reverse**: `Readonly`\<\{ `0`: `"survival"`; `1`: `"creative"`; `2`: `"adventure"`; `3`: `"survival_spectator"`; `4`: `"creative_spectator"`; `5`: `"fallback"`; `6`: `"spectator"`; \}\> = `gameModesById`

#### ~~spectator~~

> **spectator**: `6` = `6`

#### ~~survival~~

> **survival**: `0` = `0`

#### ~~survival\_spectator~~

> **survival\_spectator**: `3` = `3`

### Deprecated

use `gameModes` and `gameModesById`

***

## ~~PERMISSION\_LEVELS~~

> `const` **PERMISSION\_LEVELS**: \{ `custom`: `3`; `member`: `1`; `operator`: `2`; `reverse`: `Readonly`\<\{ `0`: `"visitor"`; `1`: `"member"`; `2`: `"operator"`; `3`: `"custom"`; \}\>; `visitor`: `0`; \}

### Type Declaration

#### ~~custom~~

> **custom**: `3` = `3`

#### ~~member~~

> **member**: `1` = `1`

#### ~~operator~~

> **operator**: `2` = `2`

#### ~~reverse~~

> **reverse**: `Readonly`\<\{ `0`: `"visitor"`; `1`: `"member"`; `2`: `"operator"`; `3`: `"custom"`; \}\> = `permissionLevelsById`

#### ~~visitor~~

> **visitor**: `0` = `0`

### Deprecated

use `permissionLevels` and `permissionLevelsById`
