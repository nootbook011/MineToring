import { BedrockWorld } from '#World/BedrockWorld';
import { PlayerList } from '#lib/Storage/PlayerList';
import { BaseBedrockBot } from '#Client/BaseBedrockBot';
import { ActionsModule } from './Modules/ActionsModule.js';
import { BedrockProtocolIO } from '#lib/BedrockProtocolIO';
import { SkinManager } from './Modules/SkinManager/SkinManager.js';
import { ChatModule } from './Modules/ChatModule.js';
export declare class BedrockBot extends BaseBedrockBot {
    #private;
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
}
//# sourceMappingURL=BedrockBot.d.ts.map