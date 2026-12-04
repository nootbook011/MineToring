export class BedrockBot extends BaseBedrockBot {
    /** @type {BedrockProtocolIO} */
    protocol: BedrockProtocolIO;
    /** @type {PlayerList} */
    playerList: PlayerList;
    /** @type {BedrockWorld} */
    world: BedrockWorld;
    /** @type {import("#World/Entities/BedrockPlayer").BedrockPlayer} */
    player: import("#World/Entities/BedrockPlayer").BedrockPlayer;
    /** @type {SkinManager} */
    skin: SkinManager;
    /** @type {ChatModule} */
    chat: ChatModule;
    /** @type {ActionsModule} */
    actions: ActionsModule;
    workDir: any;
    #private;
}
import { BaseBedrockBot } from '#Client/BaseBedrockBot';
import { BedrockProtocolIO } from '#lib/BedrockProtocolIO';
import { PlayerList } from '#lib/Storage/PlayerList';
import { BedrockWorld } from '#World/BedrockWorld';
import { SkinManager } from './Modules/SkinManager/SkinManager.js';
import { ChatModule } from './Modules/ChatModule.js';
import { ActionsModule } from './Modules/ActionsModule.js';
//# sourceMappingURL=BedrockBot.d.ts.map