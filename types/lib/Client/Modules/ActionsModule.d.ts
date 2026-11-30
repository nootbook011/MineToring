import { BaseModule } from '#lib/Client/Modules/BaseModule';
export declare class ActionsModule extends BaseModule {
    static name: string;
    get protocol(): import("../../BedrockProtocolIO.js").BedrockProtocolIO;
    injector(bot: any): void;
    respawn(): void;
    look(yaw: any, pitch: any, speed?: number): Promise<any>;
    lookAt(targetV3: any, speed?: number): Promise<void>;
    /**
     *
     * @param {number} ticks
     * @param {array} controllerKeys
     */
    move(ticks: number, controllerKeys: any[]): Promise<any>;
}
//# sourceMappingURL=ActionsModule.d.ts.map