import { V3 } from "#Core/Storage/BedrockVectors"

/**
 * Loads Bedrock-Protocol packets builders for simplified sending of the same type of packets.
 * @param {import("#lib/BedrockProtocolIO").BedrockProtocolIO} protocol
 * @param {import("#lib/Client/BedrockBot").BedrockBot} bot
 */
export function loadPacketBuilders(protocol, bot) {
    const { world, playerList, events, packets } = bot
    const l = protocol.loadBuilder.bind(protocol)
    const baseV3 = V3(0, 0, 0)

    l('text', ({ text }) => ({
        type: 'chat',
        needs_translation: false,
        source_name: bot.player.username,
        message: text,
        xuid: bot.player.xuid ?? '',
        platform_chat_id: bot.player.platformChatId ?? '',
        filtered_message: '',
    }))

    l('command_request', ({ text }) => ({
        command: text,
        origin: {
            type: 'player',
            uuid: bot.player.uuid,
            request_id: ""
        },
        internal: false,
        version: 84 // TODO: Remove hardcoded value
    }))

    l('animate', ({ id }) => ({
        action_id: id,
        runtime_entity_id: bot.player.runtimeId
    }))

    l('player_skin', ({ skin }) => ({
        uuid: bot.player.uuid,
        skin: {
            skin_id: skin.fullSkinId,
            play_fab_id: '',
            skin_resource_pack: JSON.stringify({ geometry: { default: skin.geometryIdentifier } }),
            skin_data: skin.skinData,
            animations: [],
            cape_data: skin.capeData,
            geometry_data: JSON.stringify(skin.geometryData),
            geometry_data_version: "0.0.0",
            animation_data: "",
            cape_id: skin.capeId,
            full_skin_id: skin.fullSkinId,
            arm_size: "wide",
            skin_color: skin.color,
            personal_pieces: [],
            piece_tint_colors: [],
            premium: false,
            persona: false,
            cape_on_classic: false,
            primary_user: false,
            overriding_player_appearance: false
        },
        skin_name: skin.skinName,
        old_skin_name: '',
        is_verified: skin.verified
    }))

    l('player_action', ({ action, position = baseV3, result_position = baseV3, face = -1 }) => ({
        runtime_entity_id: bot.player.runtimeId,
        action,
        position,
        result_position,
        face
    }))

    l('respawn', ({ position = baseV3 }) => ({
        position,
        state: 2,
        runtime_entity_id: bot.player.runtimeId
    }))
}