import { BedrockSkin } from "#lib/Storage/BedrockSkin"
import { statusList } from "#lib/Client/BaseBedrockBot";
import { BasePlugin } from "../BaseModule.js"
import { fileURLToPath } from 'url';
import fs from "fs"
import path from 'path';
import { LoginPacketManager } from "../LoginPacketManager.js";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const assetsPath = path.join(__dirname, 'Assets')

const vanillaSkinPackId = "aaaaaaaa-7b21-4637-9b63-8ad63622ef01"

export class SkinManager extends BasePlugin {
    static name = 'skinManager'
    skin = new BedrockSkin()

    injector(bot) {
        this.skin.skinPackId = vanillaSkinPackId
        bot.skin = this
        if (this.#handleOptions()) this.loadOfficialSkin(bot.options.skin.officialSkinName)
    }

    #handleOptions() {
        const options = this.bot.options
        const { skinPath, capePath, armSize } = options.skin
        if (!skinPath) return true

        this.loadSkin(skinPath, capePath, armSize)
    }

    loadSkinInGame(skin = this.skin) {
        const protocol = this.bot.protocol
        const loginManager = this.bot.getOrLoadPlugin(LoginPacketManager)
        const sendPlayerSkin = () => protocol.send("player_skin", { skin })

        if (this.bot.status == statusList.Spawned) sendPlayerSkin()
        else if (this.bot.status > statusList.Connecting) this.bot.waitUntilSpawn().then(sendPlayerSkin)
        loginManager.loadSkin(skin)
    }

    /**
     * Load one of the pre-installed official Minecraft skins, if skinName is not set, then selects a random skin from the list.
     * @param {string} skinName 
     */
    loadOfficialSkin(skinName = undefined) {
        const geometryPath = path.join(assetsPath, "geometry.json")
        const skinsPath = path.join(assetsPath, "skins")
        const skins = fs.readdirSync(skinsPath)

        const skinFilePath = path.join(
            skinsPath,
            skinName ? `${skinName}.json` : skins[Math.floor(Math.random() * skins.length)]
        )
        const skinObject = JSON.parse(fs.readFileSync(skinFilePath, { encoding: "utf8" }))
        const { armsize, ...skinData } = skinObject

        this.skin.geometryData = JSON.parse(fs.readFileSync(geometryPath, { encoding: 'utf8' }))
        this.skin.geometryIdentifier = `geometry.humanoid.custom${armsize ? "Slim" : ""}`
        this.skin.skinData = skinData
        this.skin.generateSkinId()

        this.loadSkinInGame()
    }

    /**
     * Loads a custom skin and cape from the direct path to PNG textures and automatically applies it in the game.
     * @param {string} skinPath 
     * @param {string} capePath 
     * @param {"wide"|"slim"} armSize 
     */
    async loadSkin(skinPath, capePath, armSize = "wide") {
        await this.skin.load(
            skinPath,
            capePath,
            path.join(assetsPath, "geometry.json"),
            `geometry.humanoid.custom${armSize == "wide" ? "" : "Slim"}`,
        )

        this.loadSkinInGame()
    }


    /**
     * The same as .loadSkin method, but it allows you to load custom geometry, it may not work on most servers.
     * @param {string} skinPath 
     * @param {string} capePath 
     * @param {string} geometryPath 
     * @param {string} geometryIdentifier Identifier of the geometry used by this skin and defined inside geometry.json file.
     */
    async loadSkinWithGeometry(skinPath, capePath, geometryPath, geometryIdentifier) {
        await this.skin.load(
            skinPath,
            capePath,
            geometryPath,
            geometryIdentifier,
        )

        this.loadSkinInGame()
    }

    /**
     * Applies other skin class to the bot.
     * @param {BedrockSkin} skin 
     * @param {boolean} [regenerateIds=true] Regenerates the skinId and capeId of the skin before applying it in the game.
     */
    copySkin(skin, regenerateIds = true) {
        if (!skin.hasSkinData || !skin.geometryData || !skin.geometryIdentifier) return false        

        this.skin = BedrockSkin.copyFrom(skin)
        if (regenerateIds) {
            this.skin.generateSkinId()
            if (this.skin.hasCapeData) this.skin.generateCapeId() 
        }
        this.loadSkinInGame()
        return true
    }
}