import { reverseObject } from "#extra/extraFunctions"

/** @enum {number} */
export const dimensions = Object.freeze({
    overworld: 0,
    nether: 1,
    the_end: 2
})
/** @enum {string} */
export const dimensionsById = Object.freeze(reverseObject(dimensions))
/** @deprecated use `dimensions` and `dimensionsById` */
export const DIMENSIONS = { ...dimensions, reverse: dimensionsById }

export const DIMENSIONS_DATA = [{
        maxCY: 19,
        minCY: -4,
    },
    {
        maxCY: 7,
        minCY: 0,
    },
    {
        maxCY: 15,
        minCY: 0,
    }
]

/** @enum {number} */
export const gameModes = Object.freeze({
    survival: 0,
    creative: 1,
    adventure: 2,
    survival_spectator: 3,
    creative_spectator: 4,
    fallback: 5,
    spectator: 6
})
/** @enum {string} */
export const gameModesById = Object.freeze(reverseObject(gameModes))
/** @deprecated use `gameModes` and `gameModesById` */
export const GAMEMODES = { ...gameModes, reverse: gameModesById }

/** @enum {number} */
export const permissionLevels = Object.freeze({
    visitor: 0,
    member: 1,
    operator: 2,
    custom: 3,
})
/** @enum {string} */
export const permissionLevelsById = Object.freeze(reverseObject(permissionLevels))
/** @deprecated use `permissionLevels` and `permissionLevelsById` */
export const PERMISSION_LEVELS = { ...permissionLevels, reverse: permissionLevelsById }