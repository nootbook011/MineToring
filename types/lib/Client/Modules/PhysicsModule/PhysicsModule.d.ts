export class MovementController {
    forward: boolean;
    back: boolean;
    left: boolean;
    right: boolean;
    jump: boolean;
    sprint: boolean;
    sneak: boolean;
}
export class PhysicsModule extends BaseModule {
    ticks: bigint;
    inputFlagsController: InputFlagsController;
    moveController: MovementController;
    /** @type {BedrockPhysicsEngine} */
    physics: BedrockPhysicsEngine;
    injector(bot: any): void;
    isPlayerLoaded(): boolean;
    startPhysics(): void;
    #private;
}
import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { InputFlagsController } from "./Physics/InputFlags.js";
import { BedrockPhysicsEngine } from "./Physics/PhysicsEngine.js";
//# sourceMappingURL=PhysicsModule.d.ts.map