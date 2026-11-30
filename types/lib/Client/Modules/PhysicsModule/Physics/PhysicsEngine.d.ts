import { AABB } from "./aabb.js";
export declare class BedrockPhysicsEngine {
    #private;
    /** @type {import('#lib/Client/BedrockBot').BedrockBot} */
    bot: import('#lib/Client/BedrockBot').BedrockBot;
    /** @type {import('./InputFlags.js').InputFlagsController} */
    inputFlagsController: import('./InputFlags.js').InputFlagsController;
    inertia: number;
    accel: number;
    constructor(bot: any, inputFlagsController: any);
    resetVelocityData(): void;
    getSurroundingBBs(queryBB: any, dimension: any): any[];
    getPlayerBB(): AABB;
    simulatePlayer(): void;
}
//# sourceMappingURL=PhysicsEngine.d.ts.map