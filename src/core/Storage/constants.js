export const DIMENSIONS = {
    reverse: {
        0: "overworld",
        1: "nether",
        2: "the_end"
    },
    overworld: 0,
    nether: 1,
    the_end: 2
}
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

export const GAMEMODES = {
    reverse: {
        0: "survival",
        1: "creative",
        2: "adventure",
        3: "survival_spectator",
        4: "creative_spectator",
        5: "fallback",
        6: "spectator"
    },
    survival: 0,
    creative: 1,
    adventure: 2,
    survival_spectator: 3,
    creative_spectator: 4,
    fallback: 5,
    spectator: 6
}
export const PERMISSION_LEVELS = {
    reverse: {
        0: "visitor",
        1: "member",
        2: "operator",
        3: "custom",
    },
    visitor: 0,
    member: 1,
    operator: 2,
    custom: 3,
}