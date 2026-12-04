# Roadmap

We are building a stable **OOP framework** in **Node.js** whose API covers the needs of bot development, test servers, convenient data reading and writing, and working with the **Minecraft Bedrock Edition** architecture. We cover not only the protocol itself, but also the storage, reading, and representation of game data in clean, understandable structures.

## Already Implemented

* [x] **World Architecture**: Created a codebase for representing the game world inside the API: interacting with blocks and entities, reading and writing, extending via the plugin system, and complete independence from the data source.
* [x] **Client**: Built a stable client based on a modified `bedrock-protocol` from **PrismarineJS**. Layered a new OOP architecture on top of it with an explicit bot state machine, full control over the bot's session, and its representation on the server. Uses the native world architecture as its foundation for data storage.
* [x] **Codecs**: Implemented codecs for decoding and encoding game data as buffers. Supports both network format and local storage. All data is written directly into world classes without intermediate objects.
* [x] **Built-in Plugins**: Implemented numerous built-in client plugins that allow you to start working with a server immediately through a clean API, without needing to know the internal workings of the protocol. Plugins for **world updates**, **chat**, **skins**, and **bot movement** are already implemented.

---

## Upcoming Goals

* [ ] **New Modules**: Add new interaction modules to replace the monolithic `ActionsModule`. It has already been split into two separate submodules - `ChatManager` and `SkinManager`. Future plans include dedicated modules for **bot movement**, interacting with **inventories** and the **world**, and managing **forms** and **windows**.
* [ ] **Inventory**: A new module in the world architecture - `BedrockInventory`. In the future, entity, block, and player inventories will inherit from it, and it will also handle core interactions with the bot's inventory.
* [ ] **Physics Module**: Improve `PhysicsModule`, fix sneaking mechanics, and add handling for liquids, different block types, and many other mechanics.
* [ ] **NBTReader Module**: A dedicated module for simplified reading of entity and item NBT data across different game versions.
* [ ] **Improved caching**: Add new data caching features, namely: writing the cache of server subchunks to **leveldb** for later use between program launches, the ability to unload subchunk that have not been used by the bot for a long time and improved hash management.
* [ ] **More Events**: Add more events from protocol packets covering mob and player actions within the bot's loaded area.
* [ ] **Multi-Version Support**: Find a working solution that allows the project to support multiple different game versions on the fly.
* [x] **Documentation Generation**: Generate documentation based on JSDoc from the source code.
* [ ] **More Tests**: Write additional automated tests.