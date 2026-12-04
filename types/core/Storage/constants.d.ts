export type dimensions = number;
/** @enum {number} */
export const dimensions: Readonly<{
    overworld: 0;
    nether: 1;
    the_end: 2;
}>;
export type dimensionsById = string;
/** @enum {string} */
export const dimensionsById: Readonly<{
    readonly 0: "overworld";
    readonly 1: "nether";
    readonly 2: "the_end";
}>;
export namespace DIMENSIONS {
    export { dimensionsById as reverse };
    export let overworld: 0;
    export let nether: 1;
    export let the_end: 2;
}
export const DIMENSIONS_DATA: {
    maxCY: number;
    minCY: number;
}[];
export type gameModes = number;
/** @enum {number} */
export const gameModes: Readonly<{
    survival: 0;
    creative: 1;
    adventure: 2;
    survival_spectator: 3;
    creative_spectator: 4;
    fallback: 5;
    spectator: 6;
}>;
export type gameModesById = string;
/** @enum {string} */
export const gameModesById: Readonly<{
    readonly 0: "survival";
    readonly 1: "creative";
    readonly 2: "adventure";
    readonly 3: "survival_spectator";
    readonly 4: "creative_spectator";
    readonly 5: "fallback";
    readonly 6: "spectator";
}>;
export namespace GAMEMODES {
    export { gameModesById as reverse };
    export let survival: 0;
    export let creative: 1;
    export let adventure: 2;
    export let survival_spectator: 3;
    export let creative_spectator: 4;
    export let fallback: 5;
    export let spectator: 6;
}
export type permissionLevels = number;
/** @enum {number} */
export const permissionLevels: Readonly<{
    visitor: 0;
    member: 1;
    operator: 2;
    custom: 3;
}>;
export type permissionLevelsById = string;
/** @enum {string} */
export const permissionLevelsById: Readonly<{
    readonly 0: "visitor";
    readonly 1: "member";
    readonly 2: "operator";
    readonly 3: "custom";
}>;
export namespace PERMISSION_LEVELS {
    export { permissionLevelsById as reverse };
    export let visitor: 0;
    export let member: 1;
    export let operator: 2;
    export let custom: 3;
}
//# sourceMappingURL=constants.d.ts.map