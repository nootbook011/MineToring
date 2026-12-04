# Events API - MineToring

Documentation of all events that can be called inside `.events` of all framework classes for which this is possible.

---

## CustomPClient

### `tick`

Called after processing one software tick. It is not synchronized with server ticks and is not recommended for use in game logic.

### `physicsTick`

Plugin: `PhysicsModule`

Called when the game's physics tick is processed; synchronized with server ticks.

### `server_ready`

Plugin: `ClientPacketSession`

Called when the server is ready to start processing the spawn of the bot player in the world.

---

## BedrockBot

### `newClient(client)`

Called when the bot class creates a new low-level client.

- `client`: [`customPClient`](../API/lib/Client/CustomPClient.md)

### `status(status)`

Called when the bot transitions to a new connection status.

- `status`: `number` New connection status.

### `chat(object)`

Plugin: `ChatModule`

Called on every new message in the game chat.

- `object`: 
    - `type`: `string` Chat message type, e.g. `chat` if it is a regular player message or `json` if it is a system message.
    - `from`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)|`undefined`: Sender of the message; if the message did not come from a player or the server did not provide a sender, then `undefined`; otherwise, the player class that wrote this message.
    - `text`: `string` Final message text, already translated and processed.
    - `rawText`: `string` Raw message text that originally arrived in the packet. It is better not to use this option for displaying data to the user.

### `command_result(object)`

Plugin: `ChatModule`

Result of command execution; usually sent by the server in response to sending a command.

- `object`: 
    - `from`: `string` Type of sender of the original command, usually `Player`.
    - `output`: `object[]` 
        - `success`: `boolean` Result of command execution.
        - `message`: `string` Translated message about successful or failed command execution.
        - `rawMessage`: `string` Raw **translateId** for outputting the corresponding command execution message. It is better not to use this option for displaying data to the user.

### `playerJoin(player)`

Plugin: `ClientPacketSession`

Called when a new player connects to the server.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

### `playerLeave(player)`

Plugin: `ClientPacketSession`

Called when a player disconnects from the server.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

---

## BedrockWorld

### `time(time)`

Called when the world's game time changes.

- `time`: `number` New time in ticks.

### `changeRain(rain)`

Called when the rain state in the world changes.

- `rain`: `boolean` New rain state.

### `changeThunder(thunder)`

Called when the thunder state in the world changes.

- `thunder`: `boolean` New thunder state.

### `experiments(experiments)`

Called when the world experiments object is updated.

- `experiments`: `object`

### `gamerules(gamerules)`

Called when the world gamerules object is updated.

- `gamerules`: `object`

### `settings(settings)`

Called when the world settings object is updated.

- `settings`: `object`

### `newPlayer(player)`

Called when a new player is added to the world.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

### `newItem(itemEntity)`

Called when a new dropped item is added to the world.

- `itemEntity`: [`BedrockItemEntity`](../API/core/World/Entities/BedrockItemEntity.md)

### `newEntity(entity)`

Called when a new entity is added to the world.

- `entity`: [`BedrockEntity`](../API/core/World/Entities/BedrockEntity.md)

### `entityDespawn(entity)`

Called when an entity is removed from the world.

- `entity`: [`BedrockEntity|BedrockPlayer|BedrockItemEntity`](../API/core/World/Entities/BedrockEntity.md)

### `dimensionCreate(dimension)`

Called when a new dimension is added to the world.

- `dimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)

### `entityEat(entity)`

Plugin: `ClientPacketSession`

Called when an entity eats something. For example, a player eats food, feeds a cow, or a sheep chews grass.

- `entity`: [`BedrockEntity|BedrockPlayer`](../API/core/World/Entities/BedrockEntity.md)

### `entityLove(entity)`

Plugin: `ClientPacketSession`

Called when an entity breeds with another entity as a result of both being fed.

- `entity`: [`BedrockEntity`](../API/core/World/Entities/BedrockEntity.md)

### `entityAnimate(entity, actionId)`

Plugin: `ClientPacketSession`

Called when an entity's animation triggers; in most cases this is a player swinging their hand.

- `entity`: [`BedrockEntity|BedrockPlayer`](../API/core/World/Entities/BedrockEntity.md)
- `actionId`: `number` Entity animation ID.

### `particle(position, particle_name)`

Plugin: `ClientPacketSession`

Called when a particle appears in the world; does not work for all particles.

- `position`: `{ x, y, z }` Vector3 coordinates where the particle appeared.
- `particle_name`: `string` Particle name.

---

## BedrockDimension

### `blockUpdate(newBlock, oldBlock, position)`

Called when a block in the dimension is updated.

- `newBlock`: `object` Data of the new block from the dimension registry.
- `oldBlock`: `object` Data of the old block from the dimension registry.
- `position`: `{ x, y, z }` Coordinates of the block that was updated.

### `blockNBTUpdate(newNBT, oldNBT, position)`

Called when the Entity NBT of a block in the dimension is updated.

- `newNBT`: `object` New Entity NBT data of the dimension block.
- `oldNBT`: `object` Old Entity NBT data of the dimension block.
- `position`: `{ x, y, z }` Coordinates of the block that was updated.

### `biomeUpdate(newBiome, oldBiome, position)`

Called when a biome in the dimension is updated.

- `newBiome`: `object` Data of the new biome from the dimension registry.
- `oldBiome`: `object` Data of the old biome from the dimension registry.
- `position`: `{ x, y, z }` Coordinates of the biome that was updated.

### `chunkLoaded(chunk)`

Plugin: `SubChunkHandler`

Called when the network handler requests all subchunks of a specific chunk from the server.

- `chunk`: [`BedrockChunk`](../API/core/World/BedrockChunk.md) The chunk whose subchunks were requested.

---

## BedrockEntity

### `dimension(newDimension, oldDimension)`

Called when an entity changes dimension.

- `newDimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)
- `oldDimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)

### `despawn`

Called when an entity is removed from the world.

### `move(position)`

Called when an entity changes its position in the world.

- `position`: `{ x, y, z }` New position.

### `rotate(rotation)`

Called when an entity changes its rotation in the world.

- `rotation`: `{ x, y, z }` New rotation.

### `states(states)`

Called when the entity states object is updated.

- `states`: `object`

### `attributes(attributes)`

Called when the entity attributes object is updated.

- `attributes`: `object`

### `{AttributeName}Change(newValue, oldValue)`

Called when a specific entity attribute is updated.

The name is generated from the attribute name string with the prefixes `minecraft:` and `player.` removed.

Example: `minecraft:player.hunger` > `hunger`

- `newValue`: `number` New value.
- `oldValue`: `number` Old value.

### `eating`

Plugin: `ClientPacketSession`

Called when an entity eats something. For example, a player eats food, feeds a cow, or a sheep chews grass.

### `love`

Plugin: `ClientPacketSession`

Called when an entity breeds with another entity as a result of both being fed.

### `animate(actionId)`

Plugin: `ClientPacketSession`

Called when an entity's animation triggers; in most cases this is a player swinging their hand.

- `actionId`: `number` Entity animation ID.

## BedrockPlayer

### `leave`

Called when the player leaves the world.

### `permission(newPermission, oldPermission)`

Called when the player's permissions are updated.

- `newPermission`: `number` New player permissions.
- `oldPermission`: `number` Old player permissions.

### `gamemode(newGamemode, oldGamemode)`

Called when the player's game mode is updated.

- `newGamemode`: `number` New game mode.
- `oldGamemode`: `number` Old game mode.

### `abilities(abilities)`

Called when the player abilities object is updated.

- `abilities`: `object`