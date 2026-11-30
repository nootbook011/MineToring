import { BedrockPlayer } from "#World/Entities/BedrockPlayer";
export declare class PlayerList {
    #private;
    values(): MapIterator<BedrockPlayer>;
    entires(): MapIterator<[string, BedrockPlayer]>;
    forEach(callBack: any): void;
    get usernames(): MapIterator<string>;
    get uniqueIds(): MapIterator<string>;
    get uuids(): MapIterator<string>;
    get size(): number;
    add(player: any): void;
    getByUsername(username: any): BedrockPlayer;
    getByUniqueId(uniqueId: any): BedrockPlayer;
    getByUUID(uuid: any): BedrockPlayer;
    hasByUsername(username: any): boolean;
    hasByUniqueId(uniqueId: any): boolean;
    hasByUUID(uuid: any): boolean;
    delete(player: any): boolean;
    clear(): void;
}
//# sourceMappingURL=PlayerList.d.ts.map