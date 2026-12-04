import { Client as PClient } from 'bedrock-protocol';
import crypto from 'crypto'
import { v3 as uuidv3 } from 'uuid';

import baseOptions from "./Options.js"

// TODO: Work with Xbox Live online Sessions

/**
 * Class that stores the player's local offline session data for the server.
 */
export class BedrockSession {
    /** @type {import('crypto').UUID} */
    uuid = ""
    xuid = 0
    /** @type {import('crypto').UUID} */
    pfid = ""
    /** @type {import('crypto').UUID} */
    ssignid = ""

    constructor(sessionObject = undefined) {
        if (!sessionObject) return
        this.sessionObject = sessionObject
    }

    get sessionObject() {
        const { uuid, xuid, pfid, ssignid } = this
        return { uuid, xuid, pfid, ssignid }
    }
    set sessionObject(session) {
        const { uuid, xuid, pfid, ssignid } = session
        this.uuid = uuid
        this.xuid = xuid
        this.pfid = pfid
        this.ssignid = ssignid
    }

    validate(name) {
        const { pfid, ssignid, uuid } = this

        if (!pfid) this.generatePfid()
        if (!ssignid) this.generateSsignid()
        if (!uuid) this.generateUuid(name)
    }

    generateSession(name) {
        this.generatePfid()
        this.generateSsignid()
        this.generateUuid(name)
    }

    generatePfid() { this.pfid = crypto.randomUUID().replace(/-/g, '').slice(0, 16).toLowerCase() }
    generateSsignid() { this.ssignid = crypto.randomUUID() }
    generateUuid(name) { this.uuid = uuidv3(name, '6ba7b811-9dad-11d1-80b4-00c04fd430c8') }
}

export class CustomPClient extends PClient {
    session

    /**
     * @param {Record<string, any>} options 
     * @param {typeof baseOptions['session']} sessionOrObject
     */
    constructor(options = {}, sessionOrObject = undefined) {
        // Currently, BedrockSession only supports offline sessions, 
        // if it is online with xuid, then the data is shifted and the server will disable the bot.
        // Temporary decision: if it online so not apply monkey patch to _connect method and .skinData
        if (!options.offline) return super(options)
        const session = sessionOrObject instanceof BedrockSession ? sessionOrObject : new BedrockSession(sessionOrObject)
        session.validate(options.username)

        options.skinData ??= {}
        Object.assign(options.skinData, {
            PlayFabId: session.pfid,
            SelfSignedId: session.ssignid
        })

        super(options)

        this.isInit = false
        this.session = session
        this.Clog = () => { }
        this.conLog = (m) => { }

        this.#replaceConnect(this._connect.bind(this))
    }

    #replaceConnect(originArrowConnect) {
        this._connect = async (sessionData) => {
            const session = this.session
            sessionData.uuid = session.uuid

            if (session.xuid) sessionData.xuid = session.xuid
            else session.xuid = sessionData.xuid

            return originArrowConnect(sessionData)
        }
    }

    init() {
        super.init()
        this.isInit = true
    }

    _tick() {
        super._tick()
        this.emit('tick')
    }
}