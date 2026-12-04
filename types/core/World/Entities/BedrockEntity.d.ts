export class BedrockEntity extends BedrockDependencies {
    events: EventEmitter<any>;
    states: {};
    id: number;
    uniqueId: bigint;
    runtimeId: bigint;
    headYaw: number;
    get type(): string;
    get metadata(): import("minecraft-data").Entity;
    get isValid(): boolean;
    set pitch(val: any);
    get pitch(): any;
    set yaw(val: any);
    get yaw(): any;
    set roll(val: any);
    get roll(): any;
    set dimension(dimension: number);
    get dimension(): number;
    create(idOrType: any, uniqueId: any, runtimeId: any): this;
    despawn(): void;
    updatePosition(x: any, y: any, z: any): void;
    updateRotation(x: any, y: any, z: any): void;
    set position(v3: {
        x: any;
        y: any;
        z: any;
    });
    get position(): {
        x: any;
        y: any;
        z: any;
    };
    set rotation(v3: {
        x: any;
        y: any;
        z: any;
    });
    get rotation(): {
        x: any;
        y: any;
        z: any;
    };
    set velocity(v3: {
        x: any;
        y: any;
        z: any;
    });
    get velocity(): {
        x: any;
        y: any;
        z: any;
    };
    updateStates(statesInput: any): void;
    #private;
}
import { BedrockDependencies } from "#Core/World/BedrockRegistry";
import { EventEmitter } from 'node:events';
//# sourceMappingURL=BedrockEntity.d.ts.map