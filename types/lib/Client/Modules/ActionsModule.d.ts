export class ActionsModule extends BaseModule {
    get protocol(): import("../../BedrockProtocolIO.js").BedrockProtocolIO;
    injector(bot: any): void;
    /**
     * Sends packets to respawn the bots player to the server.
     */
    respawn(): void;
    /**
     * Smoothly changes the `yaw` and `pitch` parameters in `bot.player`, which will eventually become the requested values.
     *
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {number} yaw Requested yaw for bots player.
     * @param {number} pitch Requested pitch for bots player.
     * @param speed Determines how fast the parameters will change, if 0, then the values will be set immediately.
     */
    look(yaw: number, pitch: number, speed?: number): Promise<any>;
    /**
     * Directs the bot's rotation to the requested Vector3 with the specified rotation speed
     *
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {import('#Core/Storage/BedrockVectors').Vector3type} targetV3
     * @param speed if 0, then the values will be set immediately.
     */
    lookAt(targetV3: import("#Core/Storage/BedrockVectors").Vector3type, speed?: number): Promise<void>;
    /**
     * Keeps the fields of the bot's `MovementController` object requested in the array for a set number of ticks enabled, then turns them off.
     *
     * - Method only works with `physics` enabled in the bot options or the loaded `PhysicsModule` plugin.
     * @param {number} ticks The number of ticks in which the specified parameters will be enabled.
     * @param {array} controllerKeys
     */
    move(ticks: number, controllerKeys: any[]): Promise<any>;
}
import { BaseModule } from '#lib/Client/Modules/BaseModule';
//# sourceMappingURL=ActionsModule.d.ts.map