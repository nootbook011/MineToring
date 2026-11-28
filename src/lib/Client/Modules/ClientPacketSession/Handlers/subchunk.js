import { BaseModule } from "#lib/Client/Modules/BaseModule";
import { Thread } from "#extra/Thread";
import { getClampedRandom } from "#extra/random";
import { statusList } from '#Client/BaseBedrockBot';
import { DIMENSIONS_DATA as dimData } from "#Core/Storage/constants";
import { Vector3 } from "#Core/Storage/BedrockVectors";

export class SubChunkHandler extends BaseModule {
    #requester
    loadQueue = new Thread()

    injector(bot) {
        bot.events.on('status', async (status) => {
            if (status == statusList.Disconnected) {
                this.loadQueue = new Thread()
                clearInterval(this.#requester)
            }
        })
    }

    startCollectChunks() {
        this.bot.client.on('level_chunk', (p) => {
            const { x, z, highest_subchunk_count } = p
            this.loadQueue.push(Vector3.pack(x, highest_subchunk_count, z))
        })
    }
    startRequestSubChunks() {
        const world = this.bot.world
        const player = this.bot.player

        const requestSubChunks = () => {
            if (this.loadQueue.length <= 0) return
            const origin = Vector3.toChunk(
                player.position.x,
                0,
                player.position.z,
            )
            const dimension = player.dimension

            const subchunksToSend = Math.trunc(getClampedRandom(35, 3, 65, 0.4))
            const minY = dimData[dimension].minCY
            const requests = []

            for (let i = 0; i < this.loadQueue.length; i++) {
                if (requests.length >= subchunksToSend) break
                const chunk = Vector3.unpack(this.loadQueue.next())
                const dx = chunk.x - origin.x
                const dz = chunk.z - origin.z
                const maxY = minY + chunk.y // chunk.y == highest_subchunk_count
                if (minY == maxY) requests.push({ dx, dy: minY, dz })
                else {
                    for (let dy = minY; dy <= maxY; dy++) {
                        requests.push({ dx, dy, dz })
                    }
                }

                world.getDimension(dimension).events.emit('chunkLoaded', chunk)
            }
            if (!requests.length) return

            this.bot.log('world', `request subchunks: ${requests.length} total, origin: ${origin.x} ${origin.y} ${origin.z}`, 0)
            this.bot.client.queue('subchunk_request', {
                dimension,
                origin,
                requests,
            })
        }

        this.#requester = setInterval(requestSubChunks, this.bot.options.fastLoading ? 10 : 100)
    }

}