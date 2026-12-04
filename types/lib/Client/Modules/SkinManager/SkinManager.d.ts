export class SkinManager extends BasePlugin {
    skin: BedrockSkin;
    injector(bot: any): void;
    loadSkinInGame(skin?: BedrockSkin): void;
    /**
     * Load one of the pre-installed official Minecraft skins, if skinName is not set, then selects a random skin from the list.
     * @param {string} skinName
     */
    loadOfficialSkin(skinName?: string): void;
    /**
     * Loads a custom skin and cape from the direct path to PNG textures and automatically applies it in the game.
     * @param {string} skinPath
     * @param {string} capePath
     * @param {"wide"|"slim"} armSize
     */
    loadSkin(skinPath: string, capePath: string, armSize?: "wide" | "slim"): Promise<void>;
    /**
     * The same as .loadSkin method, but it allows you to load custom geometry, it may not work on most servers.
     * @param {string} skinPath
     * @param {string} capePath
     * @param {string} geometryPath
     * @param {string} geometryIdentifier Identifier of the geometry used by this skin and defined inside geometry.json file.
     */
    loadSkinWithGeometry(skinPath: string, capePath: string, geometryPath: string, geometryIdentifier: string): Promise<void>;
    /**
     * Applies other skin class to the bot.
     * @param {BedrockSkin} skin
     * @param {boolean} [regenerateIds=true] Regenerates the skinId and capeId of the skin before applying it in the game.
     */
    copySkin(skin: BedrockSkin, regenerateIds?: boolean): boolean;
    #private;
}
import { BasePlugin } from "../BaseModule.js";
import { BedrockSkin } from "#lib/Storage/BedrockSkin";
//# sourceMappingURL=SkinManager.d.ts.map