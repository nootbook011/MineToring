import { BedrockEntity } from "./BedrockEntity.js";
export declare class BedrockPlayer extends BedrockEntity {
    #private;
    id: number;
    username: string;
    uuid: string;
    abilities: {};
    get isLoaded(): boolean;
    create(username: any, uniqueId: any, runtimeId: any): this;
    despawn(): void;
    leave(): void;
    get permission(): number;
    set permission(permission: number);
    get gamemode(): number;
    set gamemode(gamemode: number);
    get camera(): {
        x: any;
        y: any;
        z: any;
    };
    set camera(v3: {
        x: any;
        y: any;
        z: any;
    });
    updateAbilities(abilitiesInput: any): void;
}
//# sourceMappingURL=BedrockPlayer.d.ts.map