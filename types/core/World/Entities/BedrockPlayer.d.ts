export class BedrockPlayer extends BedrockEntity {
    username: string;
    uuid: string;
    abilities: {};
    get isLoaded(): boolean;
    create(username: any, uniqueId: any, runtimeId: any): this;
    leave(): void;
    set permission(permission: number);
    get permission(): number;
    set gamemode(gamemode: number);
    get gamemode(): number;
    set camera(v3: {
        x: any;
        y: any;
        z: any;
    });
    get camera(): {
        x: any;
        y: any;
        z: any;
    };
    updateAbilities(abilitiesInput: any): void;
    #private;
}
import { BedrockEntity } from "./BedrockEntity.js";
//# sourceMappingURL=BedrockPlayer.d.ts.map