import { EventEmitter } from 'node:events';
import { BedrockPlugins } from "#Core/Storage/BedrockPlugins";
export declare class BedrockEntity extends BedrockPlugins {
    #private;
    events: EventEmitter<any>;
    /** @type {import("#Core/World/BedrockRegistry").BedrockRegistryInstance} */
    registry: import("#Core/World/BedrockRegistry").BedrockRegistryInstance;
    states: {};
    id: number;
    uniqueId: bigint;
    runtimeId: bigint;
    headYaw: number;
    get type(): string;
    get metadata(): import("minecraft-data").Entity;
    get isValid(): boolean;
    get pitch(): any;
    set pitch(val: any);
    get yaw(): any;
    set yaw(val: any);
    get roll(): any;
    set roll(val: any);
    get dimension(): number;
    set dimension(dimension: number);
    constructor(registryOrVersion: any);
    init(version: any): this;
    create(idOrType: any, uniqueId: any, runtimeId: any): this;
    despawn(): void;
    updatePosition(x: any, y: any, z: any): void;
    updateRotation(x: any, y: any, z: any): void;
    get position(): {
        x: any;
        y: any;
        z: any;
    };
    set position(v3: {
        x: any;
        y: any;
        z: any;
    });
    get rotation(): {
        x: any;
        y: any;
        z: any;
    };
    set rotation(v3: {
        x: any;
        y: any;
        z: any;
    });
    get velocity(): {
        x: any;
        y: any;
        z: any;
    };
    set velocity(v3: {
        x: any;
        y: any;
        z: any;
    });
    updateStates(statesInput: any): void;
}
//# sourceMappingURL=BedrockEntity.d.ts.map