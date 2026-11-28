import { BedrockSkin } from "#lib/Storage/BedrockSkin";

export class BedrockPlayerSkin extends BedrockSkin {
    static name = 'skin'

    injector(player) {
        player.skin = this
    }
}