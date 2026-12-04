export class BedrockPhysicsEngine {
    constructor(bot: any, inputFlagsController: any);
    /** @type {import('#lib/Client/BedrockBot').BedrockBot} */
    bot: import("#lib/Client/BedrockBot").BedrockBot;
    /** @type {import('./InputFlags.js').InputFlagsController} */
    inputFlagsController: import("./InputFlags.js").InputFlagsController;
    inertia: number;
    accel: number;
    resetVelocityData(): void;
    getSurroundingBBs(queryBB: any, dimension: any): AABB[];
    getPlayerBB(): AABB;
    simulatePlayer(): void;
    #private;
}
import { AABB } from "./aabb.js";
//# sourceMappingURL=PhysicsEngine.d.ts.map