export declare class BedrockSkin {
    #private;
    static copyFrom(skin: any): BedrockSkin;
    verified: boolean;
    get skinName(): string;
    set skinName(v: string);
    skinPackId: string;
    get fullSkinId(): string;
    set fullSkinId(v: string);
    color: string;
    skinId: string;
    skinData: {
        width: number;
        height: number;
        data: Buffer<ArrayBuffer>;
    };
    get hasSkinData(): boolean;
    generateSkinId(): void;
    capeId: string;
    capeData: {
        width: number;
        height: number;
        data: Buffer<ArrayBuffer>;
    };
    get hasCapeData(): boolean;
    generateCapeId(): void;
    geometryData: any;
    geometryIdentifier: string;
    /**
     *
     * @param {string} skinPath
     * @param {string} capePath
     * @param {string} geometryPath
     * @param {string} geometryIdentifier
     */
    load(skinPath: string, capePath: string, geometryPath: string, geometryIdentifier: string): Promise<void>;
    write(pathToWriteDir: any): Promise<void>;
    loadSkin(pathToImage: any, skinId?: any): Promise<void>;
    writeSkin(pathToWriteDir: any, fileName?: any): Promise<void>;
    loadCape(pathToImage: any, capeId?: any): Promise<void>;
    writeCape(pathToWriteDir: any, fileName?: any): Promise<void>;
    loadGeometry(pathToJSON: any, identifier: any): Promise<void>;
    writeGeometry(pathToWriteDir: any, fileName?: any): Promise<void>;
}
//# sourceMappingURL=BedrockSkin.d.ts.map