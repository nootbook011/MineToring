import { BedrockWorld } from '#World/BedrockWorld'
import { PlayerList } from '#lib/Storage/PlayerList'
import { BaseBedrockBot } from '#Client/BaseBedrockBot'
import { PhysicsModule } from "./Modules/PhysicsModule/PhysicsModule.js"
import { ClientPacketSession } from "./Modules/ClientPacketSession/ClientPacketSession.js"
import { Logger } from '#extra/Logger'
import path from 'path'
import { BedrockProtocolIO } from '#lib/BedrockProtocolIO'
import { LoginPacketManager } from './Modules/LoginPacketManager.js'
import { SkinManager } from './Modules/SkinManager/SkinManager.js'
import { ChatModule } from './Modules/ChatModule.js'
import { InventoryModule } from './Modules/InventoryModule/InventoryModule.js'
import { MotionModule } from './Modules/MotionModule.js'

export class BedrockBot extends BaseBedrockBot {
    /** @type {BedrockProtocolIO} */
    protocol

    /** @type {PlayerList} */
    playerList

    /** @type {BedrockWorld} */
    world

    /** @type {import("#World/Entities/BedrockPlayer").BedrockPlayer} */
    player

    /** @type {SkinManager} */
    skin

    /** @type {ChatModule} */
    chat

    /** @type {MotionModule} */
    motion

    workDir

    /** @type {BaseBedrockBot['init']} */
    async init(options, plugins = []) {
        if (this.isInit) return super.init()
        if (options) {
            const { botDir, logging } = options
            
            if (logging) {
                const logger = this.loadPlugin(Logger)
                logger.level = logging.level ?? 0
                logger.logPath = logging.logToFile && botDir ? path.join(botDir, 'logs') : undefined
            }
            if (botDir) this.workDir = botDir
        }

        await super.init(options)

        this.#initStorage()
        this.#initBasePlugins()
        this.#initPlugins(plugins)

    }

    #initStorage() {
        this.protocol = new BedrockProtocolIO(this.packets)
        this.world = new BedrockWorld(this.registry)
        this.playerList = new PlayerList()
    }

    #initBasePlugins() {
        const plugins = [
            ClientPacketSession,
            LoginPacketManager,
            SkinManager,
            ChatModule,
            InventoryModule,
            MotionModule,
            this.options.physics ? this.loadPlugin(PhysicsModule) : undefined
        ]

        this.loadPlugins(plugins)
    }

    #initPlugins(plugins) {
        try {
            this.loadPlugins(plugins)
        } catch (e) {
            this.log('error', `Unexpected error during plugins initialization: ${e}.`)
            throw e
        }
    }
}