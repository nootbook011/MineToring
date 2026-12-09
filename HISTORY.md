# 0.8.0

## Major changes

* **Physics engine [BETA]**: The first working prototype of the physics engine has been added. Its core logic was taken from **prismarine-physics** and adapted for Bedrock specifics. At the moment, basic movement around the world works: walking, running, jumping. Everything else is not implemented, including: sneaking, fluid handling, collision with entities, flight both with elytra and in creative mode.
    * Physics can be enabled in the bot settings `options.config.physics = true` or by loading the `PhysicsModule` plugin directly. To control it, use the input controller on the bot class `bot.moveController`. [See example/WalkBot.js](/examples/WalkBot.js)
* **Items**: A new class `BedrockItemStack` has been added, similar in functionality to `BedrockBlock`; it defines a separate item stack. Along with it, support for dropped items as entities `BedrockItemEntity` has been added. [API documentation for BedrockItemStack](/docs/API/core/World/BedrockItemStack.md)
* **BedrockServer removed**: The `BedrockServer` class has been removed as useless; the list of all players on the server is now stored directly in the bot class, use `bot.playerList`.
* **Many API changes**: Many API methods have been changed/added; you should familiarize yourself with the new [API documentation](/docs/API/README.md) and check the logic of your projects.
* **ActionsModule removed**: The monolithic `ActionsModule` plugin has been split into several independent plugins: `chat` and `motion`. In the future, it is planned to expand the list of built-in plugins for interacting with the server.

## Technical changes

* **Architecture refactoring**: This is probably the last serious change to the project architecture; MineToring is now explicitly divided into different architecture layers: core and client.
    * **Core** - the main architecture for storing Minecraft Bedrock Edition data, independent of the bot or protocol and working locally.
    * **Client** - connects the server to the protocol, and that in turn to the core architecture; this is most similar to what the real game client does.
* **Codecs**: Codec classes have been added that have static methods for decoding and encoding network data buffers sent by the server. To the previous two already implemented codecs for biome and block data, a proprietary native NBT codec has been added; the project abandoned the `prismarine-nbt` library for higher performance and independence from `protodef` decoding.
* **Code changes**: Many API and protocol bugs have been fixed, and the logic of many code sections has been changed to improve performance and improve the API.

---

## 0.7.6

* **SubChunk BugFix**: Fixed the bug of losing subchunk data in the flat world.
* **ChatBot example fix**

## 0.7.5

### Major Changes

* **Block and Biome Support**: MineToring now supports blocks! The `BedrockChunk` and `BedrockSubChunk` classes no longer just store network data, they can now decode it independently and populate their own structures with block and biome details. Plenty of convenient API methods have been added to access blocks by coordinates, perform highly efficient block searches, and iterate through blocks directly inside a dimension. [Learn more in the API documentation](./docs/EN/API.md).
* **Skin Support**: Added a new `BedrockSkin` class that holds player skin data. Along with it, a new `ActionsModule.changeSkin` API method and a new bot configuration block have been introduced. You can now specify paths to the bot's skin, cape, and custom skin geometry, as well as change skins on the fly while in-game. [Learn more in the API documentation](./docs/EN/API.md).
* Added new bot configuration options: `fastLoading`, `loadingTimeout`, `loginWithDifferentSkins`, and `ignoreProtocolErrors`.
* Added a new `BedrockPlayer.structure` property, which indicates which structure the bot is currently located in. *Note: This property is only available on the class instance representing the bot player in the world.*

### Technical Changes

* **Architecture Refactoring**: A key change in this update is a complete overhaul of MineToring's architecture. The project has temporarily transitioned to a monolithic core, resulting in the **complete removal of all multi-version elements, including protocol-related structures and the `BedrockProtocol` class itself**. Development will now focus on ensuring stability across game versions **1.21.0 – 1.21.100**. All 1.21 protocol files have been moved into the primary core.
    * **Why was this decision made?** Currently, the project is focused on adding new API methods, improving existing ones, and actively fixing bugs in the core. The previous protocol structure proved to be overly complex and unreliable, slowing down development without offering practical benefits.
    * **What's next?** We are actively searching for a new solution to support multiple game versions. The current monolithic setup is purely temporary and will be replaced by a more thought-out architecture in the future.
* **Improved Authentication**: Refined the authentication and server connection process inside the `ClientPacketSession` module. The bot now connects to servers and loads the world much more reliably.
* **Numerous Bug Fixes**: Resolved errors and bugs from previous versions.

## 0.7.0

### Major Changes

* **Entity Support**: MineToring now supports entities! Added support for displaying all entities within bot render distance.
    * *Currently supported:* Standard entities/mobs and players.
* **EventEmitter Integration**: The `BedrockWorld`, `BedrockDimension`, `BedrockEntity`, `BedrockPlayer`, and `ActionsModule` classes now support **EventEmitter**.
    * Events are accessed via the `.events` method.
* **BedrockServer**: Introducing new `BedrockServer` class! All technical information from the `start_game` packet, as well as the current full list of players with their basic data, is now in this class.
* **Examples**: The `tests` folder is no longer used for storing demonstration code. All examples have been moved to the [`examples`](./examples) directory.
* **API Documentation**: MineToring now maintains official API documentation!
    * It will be updated and expanded in accordance with the source code.
    * It provides up-to-date and detailed information about methods, EventEmitter events, and the contents of all dynamic methods and variables within the core classes.
    * [**View the API Documentation**](./docs/EN/API.md)

### Technical Changes

* **Global Refactoring**: A large-scale refactoring of the core and protocols has been conducted.
    * Deep code cleanup and structural optimization performed.
    * Folders in the `src` directory have been given logical and clear names.
* **Plugin System**: Legacy `Engines` system has been completely replaced by a new plugin system. This provides a more modern and performant API for extending functionality.
* **Dynamic `ProtocolLoader`**: The class has been completely rewritten.
    * The main protocol class is now accessible via a static method without the need for manual validation.
    * Loading is now dynamic: any `default export` from a JS file in the protocol folder is loaded automatically.
    * The `DataBase` module has been deprecated and completely removed from the project.
* **Bug Fixes**: Numerous minor bugs and errors have been resolved.

## 0.6.1
* **Data loss fixed**: Fixed SubChunks loss.


## 0.6
* **Now in Open Source**

* **Bot Load Test**: Added clientWorldData test in clients tests section, this test checks for data lose and verifies bot performance.
* **Stable Loading Systems**: Following a comprehensive refactoring of SubChunks and Blobs systems, data loss has been eliminated across all volume scales. This update significantly enhances overall system throughput and operational stability.
* **blobs support**: Now ClientPacketsSession module able to work with cache mode enabled.
* **improved client imitation**: You can now enable simulateChunksLoading in the BedrockBot options config. This mode ensures the bot waits for all level_chunk/subchunk packets within view distance to be received, which may slightly increase initialization time.
* **Refactor and cleanUp**: Legacy PacketsMain and PacketsAuto classes have been replaced by a unified ClientPacketsSession. This consolidates their functionality into a monolithic architecture while streamlining the remaining codebase.

## 0.5
* **Adapters**: Now you can change standard network data processing lib by writing your own simple adapter.
* **Plugins**: Now you can upload your own plugins directly to the base class of bot.
* **DataBase**: Now the storage classes from the core take their metadata from protocol class.
* **BugFix and CleanUp**: Some BugFix and clean in tests.

## 0.4
**Global Refactoring**: improved bot client, dynamic protocol imports.

## 0.3
Refactoring: introduced Dimension, World, and Server classes.

## 0.2
Added classes for storing Chunks and Sub-chunks.


## 0.1
Initial client and base methods.