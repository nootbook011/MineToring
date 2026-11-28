import { BasePlugin } from "./BaseModule.js"

export class LoginPacketManager extends BasePlugin {
    static name = 'loginManager'
    get loginPacket() { return this.bot.customLoginPacket }

    /** @param {import("#lib/Storage/BedrockSkin").BedrockSkin} skin  */
    loadSkin(skin) {
        const loginPacket = this.loginPacket
        if (!skin) return

        const toBase64 = (data, encoding) => Buffer.from(data, encoding).toString('base64')
        const skinData = {
            AnimatedImageData: [],
            ArmSize: "wide",
            CapeData: toBase64(skin.capeData.data),
            CapeId: skin.capeId,
            CapeImageHeight: skin.capeData.height,
            CapeImageWidth: skin.capeData.width,
            CapeOnClassicSkin: false,
            PersonaPieces: [],
            PersonaSkin: false,
            PieceTintColors: [],
            PremiumSkin: false,
            SkinAnimationData: "",
            SkinColor: "#0",
            SkinData: toBase64(skin.skinData.data),
            SkinGeometryData: toBase64(JSON.stringify(skin.geometryData), 'utf8'),
            SkinGeometryDataEngineVersion: toBase64(skin.geometryData.format_version, 'utf8'),
            SkinId: skin.skinId,
            SkinImageHeight: skin.skinData.height,
            SkinImageWidth: skin.skinData.width,
            SkinResourcePatch: toBase64(
                JSON.stringify({ geometry: { default: skin.geometryIdentifier } }),
                'utf8'
            ),
        }

        Object.assign(loginPacket, skinData)
    }

}