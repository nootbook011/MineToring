import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { statusList } from '#Client/BaseBedrockBot';
import { BlobsManager } from "../BlobsManager.js";

export class BlobsHandler extends BaseModule {
    #requester
    have = []
    missing = []

    resetCache() {
        this.have = []
        this.missing = []
    }
    /** @type {BlobsManager} */
    get hashMap() { return this.bot.getOrLoadPlugin(BlobsManager) }

    injector(bot) {
        bot.loadPlugin(BlobsManager)
        bot.events.on('status', async (status) => {
            if (status == statusList.Disconnected) {
                this.resetCache()
                clearInterval(this.#requester)
            }
        })
    }

    startCollectChunks() {
        const bot = this.bot
        bot.client.on('level_chunk', (p) => {
            const blob_hashes = p?.blobs?.hashes
            if (!blob_hashes) return

            for (const hash of blob_hashes) {
                if (!hash) continue
                if (this.hashMap.has(hash)) this.have.push(hash)
                else this.missing.push(hash)
            }
        })

        bot.client.on('subchunk', (p) => {
            for (const entry of p.entries) {
                const hash = entry.blob_id
                if (!hash || entry.result !== 'success') continue
                if (this.hashMap.has(hash)) this.have.push(hash)
                else this.missing.push(hash)
            }
        })
    }
    startRequestBlobs() {

        const sendHashes = () => {
            const missing = this.missing
            const have = this.have
            const misses = missing.length; const haves = have.length
            if (!misses && !haves) return

            this.bot.log('world', `request blobs. miss/have: ${misses}/${haves}`, 0)
            this.bot.client.queue('client_cache_blob_status', {
                misses,
                haves,
                missing,
                have,
            })
            this.resetCache()
        }

        this.#requester = setInterval(sendHashes, this.bot.options.fastLoading ? 10 : 200)
    }
}