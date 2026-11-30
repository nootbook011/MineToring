import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { InputFlagsController } from "./Physics/InputFlags.js";
import { BedrockPhysicsEngine } from "./Physics/PhysicsEngine.js";
export declare class MovementController {
    forward: boolean;
    back: boolean;
    left: boolean;
    right: boolean;
    jump: boolean;
    sprint: boolean;
    sneak: boolean;
}
export declare class PhysicsModule extends BaseModule {
    #private;
    static name: string;
    ticks: bigint;
    inputFlagsController: InputFlagsController;
    moveController: MovementController;
    /** @type {BedrockPhysicsEngine} */
    physics: BedrockPhysicsEngine;
    injector(bot: any): void;
    isPlayerLoaded(): boolean;
    startPhysics(): void;
}
//# sourceMappingURL=PhysicsModule.d.ts.map