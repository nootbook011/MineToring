import { BedrockEntity } from "#World/Entities/BedrockEntity"
import { BedrockPlayer } from "#World/Entities/BedrockPlayer"
import { BedrockItemEntity } from "#World/Entities/BedrockItemEntity"
import { BedrockAttributes } from "#Core/Modules/BedrockAttributes"
import { ByteStream } from "#Core/Storage/Binary/ByteStream"
import { gameModes, gameModesById } from "#Core/Storage/constants"
import { ChunkBiomesCodec, ChunkBorderBlocksCodec } from "#codecs/Network/chunk"
import { SubChunkBlocksEntityCodec, SubChunkCodec } from "#codecs/Network/subchunk"
import { ChunkAccessError } from "#extra/errors"
import { BedrockItemStack } from "#World/BedrockItemStack"
import { BlobsManager } from "../BlobsManager.js"
import { BedrockPlayerSkin } from "#Core/Modules/BedrockPlayerSkin"
import { blocksRuntimeIdsHashGenerator } from "#codecs/Level/nbt"
import { V3 } from "#Core/Storage/BedrockVectors"

/**
 * Loads static Bedrock-Protocol packets handlers which are responsible for updating data and events.
 * @param {import("#lib/BedrockProtocolIO").BedrockProtocolIO} protocol
 * @param {import("#lib/Client/BedrockBot").BedrockBot} bot
 */
export function loadPacketHandlers(protocol, bot) {
    const { world, playerList, events } = bot
    const l = protocol.loadHandler.bind(protocol)

    function parseGamerules(gamerules) {
        const result = {}
        for (const gamerule of gamerules) {
            const { name, value } = gamerule
            result[name] = value
        }
        return result
    }
    function parseExperiments(experiments) {
        const result = {}
        for (const experiment of experiments) {
            const { name, enabled } = experiment
            result[name] = enabled
        }
        return result
    }
    function parseEntityMetadata(metadata) {
        const result = {}
        for (const state of metadata) {
            const { key, value } = state
            result[key] = value
        }
        return result
    }
    function parsePlayerAbilities(abilities) {
        // not sure if other values are important or how to store them, for now only first one.
        return abilities[0]?.enabled ?? {}
    }

    /** @param {BedrockPlayerSkin} skin  */
    function parseNetworkSkin(data, skin) {
        const {
            full_skin_id, skin_data,
            cape_id, cape_data,
            skin_resource_pack, geometry_data,
        } = data

        skin.fullSkinId = full_skin_id
        skin.skinData = skin_data
        skin.capeId = cape_id
        skin.capeData = cape_data
        skin.geometryIdentifier = JSON.parse(skin_resource_pack).geometry.default
        skin.geometryData = JSON.parse(geometry_data)
    }


    l('item_registry', (p) => {
        bot.registry.loadItemStates(p.itemstates)
    })

    l('start_game', (p) => {
        initRegistry()
        initWorld()
        initLocalPlayer()

        function initRegistry() {
            const { itemstates, block_network_ids_are_hashes, engine } = p
            const registry = world.registry ?? world.init(engine)
            if (!registry) throw new Error(`Cannot load world registry from ${engine}.`)

            registry.loadItemStates(itemstates)
            registry.initBlocks(block_network_ids_are_hashes ? blocksRuntimeIdsHashGenerator : false)
        }
        function initWorld() {
            const {
                world_name,
                difficulty, hardcore, world_gamemode,
                seed, generator, spawn_position,
                achievements_disabled, map_enabled, bonus_chest, enable_commands,
                server_chunk_tick_range, edu_features_enabled, day_cycle_stop_time, rain_level, lightning_level,
                gamerules, experiments,
            } = p

            world.create({
                name: world_name,
                defaultGamemode: gameModes[world_gamemode],
                difficulty: difficulty,
                hardcore: hardcore,
                spawnWithMap: map_enabled,
                bonusChest: bonus_chest,
                generator: generator,
                seed: Array.isArray(seed) ? BigInt(seed).toString() : seed,
                spawnpoint: spawn_position,
                chunkTickRange: server_chunk_tick_range,
                achievements: !achievements_disabled,
                commands: enable_commands,
                eduFeatures: edu_features_enabled,
            })

            world.time = day_cycle_stop_time
            world.rain = !!rain_level
            world.thunder = !!lightning_level
            world.updateGamerules(parseGamerules(gamerules))
            world.updateExperiments(parseExperiments(experiments))

            bot.log('world', 'World startgame initialized', 0)
        }
        function initLocalPlayer() {
            const {
                entity_id, runtime_entity_id,
                player_gamemode,
                player_position,
                permission_level, rotation, dimension, enchantment_seed
            } = p
            const BPlayer = playerList.getByUsername(bot.username) ?? new BedrockPlayer(bot.registry)

            BPlayer.create(
                bot.username,
                entity_id,
                runtime_entity_id
            ).loadPlugin(BedrockAttributes, undefined, true)
            BPlayer.uuid ||= bot.session.uuid
            BPlayer.position = player_position
            BPlayer.dimension = dimension
            BPlayer.pitch = rotation.x
            BPlayer.yaw = rotation.z

            BPlayer.permission = permission_level
            BPlayer.gamemode = gameModesById[player_gamemode] == gameModes.fallback
                ? world.settings.defaultGamemode ?? gameModes.survival
                : player_gamemode
            BPlayer.enchantmentSeed = enchantment_seed

            world.addEntity(BPlayer)
            bot.player = BPlayer
            bot.log('client', 'Client player class initialized', 0)
        }
    })

    l('add_entity', (p) => {
        const {
            entity_type,
            unique_id, runtime_id,
            attributes, metadata,
            position, yaw, head_yaw, pitch
        } = p
        const BEntity = new BedrockEntity(world.registry)

        BEntity.create(entity_type, unique_id, runtime_id).loadPlugin(BedrockAttributes, undefined, true)
        BEntity.position = position
        BEntity.dimension = bot.player.dimension
        BEntity.yaw = yaw
        BEntity.headYaw = head_yaw
        BEntity.pitch = pitch

        BEntity.updateStates(parseEntityMetadata(metadata))
        BEntity.attributes.update(attributes)

        world.addEntity(BEntity)
    })

    l('add_player', (p) => {
        const {
            username,
            uuid, unique_id, runtime_id,
            position, velocity, yaw, head_yaw, pitch,
            permission_level, gamemode,
            metadata, abilities,
            device_id, device_os
        } = p
        const BPlayer = playerList.getByUniqueId(unique_id) ?? new BedrockPlayer(world.registry)

        BPlayer.create(username, unique_id, runtime_id).loadPlugin(BedrockAttributes, undefined, true)
        BPlayer.uuid = uuid
        BPlayer.position = position
        BPlayer.velocity = velocity
        BPlayer.dimension = bot.player.dimension
        BPlayer.yaw = yaw
        BPlayer.headYaw = head_yaw
        BPlayer.pitch = pitch

        BPlayer.updateStates(parseEntityMetadata(metadata))
        BPlayer.updateAbilities(parsePlayerAbilities(abilities))

        BPlayer.permission = permission_level
        BPlayer.gamemode = gamemode == gameModes.fallback
            ? world.settings.defaultGamemode ?? gameModes.survival
            : gamemode
        BPlayer.device = {
            id: device_id,
            os: device_os,
        }

        world.addEntity(BPlayer)
    })

    l('add_item_entity', (p) => {
        const {
            entity_id_self, runtime_entity_id,
            item,
            position, metadata
        } = p
        const { network_id, count, extra } = item
        const BEntity = new BedrockItemEntity(world.registry)
        const itemStack = new BedrockItemStack(world.registry)

        itemStack.create(network_id, count, extra.nbt, true)
        BEntity.create(entity_id_self, runtime_entity_id, itemStack)

        BEntity.updateStates(parseEntityMetadata(metadata))
        BEntity.position = position
        BEntity.dimension = bot.player.dimension

        world.addEntity(BEntity)
    })

    l('remove_entity', (p) => {
        const { entity_id_self } = p
        const entity = world.getEntityByUniqueId(entity_id_self)
        if (!entity) return

        world.despawnEntity(entity)
    })

    l('move_entity_delta', (p) => {
        const { runtime_entity_id, x, y, z, rot_x, rot_y, rot_z } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return

        entity.updatePosition(x, y, z)
        entity.updateRotation(rot_x, rot_y, rot_z)
    })

    l('move_player', (p) => {
        const { runtime_id, position, yaw, pitch, head_yaw } = p
        const player = world.getEntityByRuntimeId(runtime_id)
        if (!player?.isValid) return

        player.position = position
        player.updateRotation(pitch, yaw)
        player.headYaw = head_yaw
    })

    l('set_entity_motion', (p) => {
        const { velocity, runtime_entity_id } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return

        entity.velocity = velocity
    })

    l('set_entity_data', (p) => {
        const { metadata, runtime_entity_id } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return

        entity.updateStates(parseEntityMetadata(metadata))
    })

    l('update_attributes', (p) => {
        const { runtime_entity_id, attributes } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return
        entity.attributes.update(attributes)
    })

    l('update_abilities', (p) => {
        const { permission_level, abilities, entity_unique_id } = p
        const player = bot.playerList.getByUniqueId(entity_unique_id)
        if (!player?.isValid) return

        player.permission = permission_level
        player.updateAbilities(parsePlayerAbilities(abilities))
    })

    // ===== chunks =====
    l('level_chunk', (p) => {
        const { x, z, dimension: dimensionId, cache_enabled, payload, blobs } = p
        const dimension = world.getOrCreateDimension(dimensionId)
        const blobsManager = bot.getPlugin(BlobsManager)

        const BChunk = dimension.createChunk(x, z)

        // A cache_enabled level_chunk packet also sends data to payload 
        // specific data about the Border_Blocks in it, 
        // probably for the performance of the original client's physics when working with them, 
        // but we don't read it.
        // If they are needed, we still have a codec to read them.
        if (cache_enabled)
            blobsManager.query(blobs?.hashes?.[0], (payload) => ChunkBiomesCodec.decode(payload, BChunk))
        else ChunkBiomesCodec.decode(payload, BChunk)
    })

    l('subchunk', (p) => {
        const { entries, origin, cache_enabled, dimension: dimensionId } = p
        const dimension = world.getOrCreateDimension(dimensionId)
        const blobsManager = bot.getPlugin(BlobsManager)
        let BChunk

        for (const entry of entries) {
            const pos = V3(origin.x + entry.dx, origin.y + entry.dy, origin.z + entry.dz)
            if (BChunk?.position?.x !== pos.x || BChunk?.position?.z !== pos.z) {
                BChunk = dimension.getChunk(pos.x, pos.z)
                if (!BChunk) continue
            }

            const { payload, result, blob_id: hash } = entry
            const BSubChunk = BChunk.createSubChunk(pos.y)
            if (result != 'success') continue

            if (cache_enabled)
                blobsManager.query(hash, (payload) => SubChunkCodec.decode(payload, BSubChunk))
            else {
                // Without cache in payload Block Data + BlocksEntity Data
                // So we create a Stream for the codecs read them from the correct offset
                const stream = ByteStream.from(payload)
                SubChunkCodec.decode(stream, BSubChunk)
                if (stream.peek() === undefined) continue
                SubChunkBlocksEntityCodec.decode(stream, BSubChunk)
            }
        }
    })

    l('client_cache_miss_response', (p) => {
        const { blobs } = p
        const blobsManager = bot.getOrLoadPlugin(BlobsManager)

        for (const blob of blobs) {
            const { hash, payload } = blob
            blobsManager.set(hash, payload)
        }
    })

    // ===== blocks =====

    function applyBlockUpdate(position, runtime_id, layer, dimension) {
        const { x, y, z } = position
        dimension ??= world.getDimension(bot.player.dimension)
        if (!dimension) return bot.log('protocol', `Server sent an block update in an uncreated dimension, skipped.`, 0)

        try {
            dimension.setBlockId(x, y, z, layer, runtime_id)
            dimension.deleteBlockEntity(x, y, z)
        } catch (e) {
            if (e instanceof ChunkAccessError) bot.log('protocol', `Server sent an block update outside of loaded chunks, error skipped.`, 0)
            else throw e
        }
    }

    l('update_block', (p) => {
        const { position, block_runtime_id, layer } = p
        applyBlockUpdate(position, block_runtime_id, layer)
    })

    l('update_block_synced', (p) => {
        // This packet is sent by the server to set the final position of the entity block
        // in advance before it lands, technically the same as update_block.
        const { position, block_runtime_id, layer } = p
        applyBlockUpdate(position, block_runtime_id, layer)
    })

    l('update_subchunk_blocks', (p) => {
        const { blocks, extra } = p
        const dimension = world.getDimension(bot.player.dimension)

        for (const block of blocks) {
            const { position, runtime_id } = block
            applyBlockUpdate(position, runtime_id, 0, dimension)
        }

        for (const block of extra) {
            const { position, runtime_id } = block
            applyBlockUpdate(position, runtime_id, 1, dimension)
        }
    })

    l('block_entity_data', (p) => {
        const { position, nbt } = p
        const { x, y, z } = position

        const dimension = world.getDimension(bot.player.dimension)
        if (!dimension) return bot.log('protocol', `Server sent an BlockEntity update in an uncreated dimension, skipped.`, 0)

        try {
            dimension.setBlockEntity(x, y, z, nbt)
        } catch (e) {
            if (e instanceof ChunkAccessError) bot.log('protocol', `Server sent an BlockEntity update outside of loaded chunks, error skipped.`, 0)
            else throw e
        }

    })

    // ===== world =====

    l('set_time', (p) => { world.time = p.time })

    l('level_event', (p) => {
        const { event, position, data } = p

        switch (event) {
            case 'start_rain': world.rain = true; break
            case 'stop_rain': world.rain = false; break
            case 'start_thunder': world.thunder = true; break
            case 'stop_thunder': world.thunder = false; break
        }
    })

    l('entity_event', (p) => {
        const { event_id, runtime_entity_id, data } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return
        const wEmit = world.events.emit.bind(world)
        const eEmit = entity.events.emit.bind(entity)

        switch (event_id) {
            case 'eating_item': { // Has Data
                eEmit("eating")
                wEmit("entityEat", entity)
                break
            }
            case 'love_particles': {
                eEmit("love")
                wEmit("entityLove", entity)
            }
        }
    })

    l('event', (p) => {
        const { event_type, event_data } = p
        const stream = new ByteStream(Buffer.from(event_data))

        switch (event_type) {
            // the server sends this only in the scenario of killing an entity by a local player (bot).
            // The purpose of this event is not entirely clear and may be deleted.
            case "mob_killed": {
                break
                const killerId = stream.readVarLong()
                const entityId = stream.readVarLong()
                // const deathCauseId = stream.readVarInt()

                const entity = world.getEntityByUniqueId(entityId)
                const killer = world.getEntityByUniqueId(killerId)
                if (!entity || !entity.isValid) return
                if (!killer || !killer.isValid) return
                break
            }
        }
    })

    l('spawn_particle_effect', (p) => {
        const { dimension, entity_id, position, particle_name } = p
        world.events.emit('particle', position, particle_name)
    })

    l('animate', (p) => {
        const { action_id, runtime_entity_id } = p
        const entity = world.getEntityByRuntimeId(runtime_entity_id)
        if (!entity?.isValid) return

        entity.events.emit('animate', action_id)
        world.events.emit('entityAnimate', entity, action_id)
    })

    l('game_rules_changed', (p) => {
        const { rules } = p

        world.updateGamerules(parseGamerules(rules))
    })

    l('set_difficulty', (p) => { world.updateSettings({ difficulty: p.difficulty }) })

    l('set_commands_enabled', (p) => { world.updateSettings({ commands: p.enabled }) })

    // ===== player =====

    l('respawn', (p) => { if (bot.player) bot.player.position = p.position })

    l('set_health', (p) => { if (bot.player) bot.player.health = p.health })

    l('update_player_game_type', (p) => {
        const { player_unique_id, gamemode } = p
        const player = playerList.getByUniqueId(player_unique_id)
        if (!player?.isValid) return
        player.gamemode = gamemode
    })

    l('set_player_game_type', (p) => {
        if (!bot.player?.isValid) return
        bot.player.gamemode = p.gamemode
    })

    l('player_skin', (p) => {
        const { uuid, skin } = p
        const player = playerList?.getByUUID?.(uuid)
        if (!player?.isValid) return

        parseNetworkSkin(skin, player.skin)
    })

    l('player_list', (p) => {
        const { records } = p
        const { records_count, type } = records

        for (let i = 0; i < records_count; i++) {
            const record = records.records[i]

            switch (type) {
                case "add": {
                    if (playerList.hasByUUID(record.uuid)) continue
                    const {
                        username, uuid, xbox_user_id, entity_unique_id, platform_chat_id,
                        skin_data,
                        is_host, is_subclient, is_teacher,
                    } = record
                    const player = new BedrockPlayer(world.registry)

                    player.create(username, entity_unique_id)
                    player.uuid = uuid
                    player.xuid = xbox_user_id
                    player.playFabId = skin_data.play_fab_id
                    player.platformChatId = platform_chat_id
                    player.role = {
                        host: is_host,
                        subclient: is_subclient,
                        teacher: is_teacher,
                    }

                    const skinPlugin = player.loadPlugin(BedrockPlayerSkin)
                    parseNetworkSkin(skin_data, skinPlugin)

                    playerList.add(player)
                    bot.events.emit('playerJoin', player)
                    break
                }
                case "remove": {
                    const player = playerList.getByUUID(record.uuid)
                    if (!player) continue

                    playerList.delete(player)
                    player.leave()
                    bot.events.emit('playerLeave', player)
                    break
                }
            }
        }
    })

    l('change_dimension', (p) => {
        if (!bot.player) return
        bot.player.dimension = p.dimension
        bot.player.position = p.position
    })

    l('current_structure_feature', (p) => {
        if (!bot.player) return
        bot.player.structure = p.current_feature
    })

    // ===== misc =====

    l('chunk_radius_update', (p) => {
        const { chunk_radius } = p
        const settings = bot.options.settings
        const reqRadius = Number(chunk_radius)
        if (Number.isNaN(reqRadius)) return

        if (settings.viewDistance !== reqRadius) {
            bot.log(`server`, `Server requested change ViewDistance: ${reqRadius}`, 1)
            settings.viewDistance = reqRadius
        }
    })
}