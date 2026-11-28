import { statusList } from '#lib/Client/BaseBedrockBot'
import { EventEmitter } from 'node:events'

export class BlobsManager {
    /** @type {Map<BigInt, Buffer>} */
    hashMap = new Map()
    events = new EventEmitter().setMaxListeners(500)

    injector(bot) {
        bot.events.on('status', async (status) => {
            if (status == statusList.Disconnected) this.events.removeAllListeners()
        })
    }

    delete(hash) { return this.hashMap.delete(BigInt(hash)) }
    get(hash) { return this.hashMap.get(BigInt(hash)) }
    has(hash) { return this.hashMap.has(BigInt(hash)) }
    set(hash, data) {
        hash = BigInt(hash)
        this.hashMap.set(hash, data)
        this.events.emit(hash.toString(), data)
    }
    query(hash, callback) {
        if (this.has(hash)) callback(this.get(hash))
        else this.events.once(BigInt(hash).toString(), callback)
    }

    clear() {
        this.events.removeAllListeners()
        this.hashMap.clear()
    }
}