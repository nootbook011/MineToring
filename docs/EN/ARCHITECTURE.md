# Project Architecture

Source code file architecture: what each block is responsible for and which classes reside within it. The project follows OOP and separation of concerns.

## Structure

```md
/
├── core/     ← Independent world architecture.
│  ├── Modules/   ← Modules for core classes.
│  ├── Storage/   ← Helper classes.
│  └── World/     ← Core classes.
│
├── lib/      ← Client, server, and related handling.
│  ├── Client/    ← Client classes and modules.
│  ├── Storage/   ← Shared classes.
│  └── BedrockProtocolIO.js ← Helper class for protocol packets.
│
├── extra/    ← Unrelated helper functions and classes.
│
├── codecs/   ← Codecs for decoding data buffers.
│   ├── Network/   ← Network codecs.
│   └── Level/     ← Local storage codecs.
│
└── index.js  ← Package exports.

```

## Core

The core is a custom world architecture designed specifically for **Minecraft Bedrock**. It consists of independent classes, each implementing a layer for storing, modifying, and analyzing data regardless of its source.

- **World**: Data on time, weather, dimensions, entities, game rules, experiments, and other world information.
- **Entities**: Data on entities, players, and items.
- **Items**: Data on a specific item, such as a dropped item entity or an item in a chest.
- **Dimensions**: Methods for retrieving and searching blocks and biomes within a dimension using a local chunk map.
- **Chunks**: Storage and processing of biome and subchunk data.
    - **Subchunks**: Information about the palette and blocks inside a subchunk.
    - **Blocks**: Complete information about specific blocks in the world.
    - **Biomes**: 2D/3D biome map within a chunk.



## lib

A library providing a convenient wrapper over the framework core and implementing client, server, and related functionality.

### Client

A modified client based on the **bedrock-protocol** library with numerous improvements for convenient high-level interaction.

* **Base Client**: Handles low-level network communication with a remote server over the Bedrock protocol. Includes built-in generation and saving of client session data for re-authentication, allowing multiple reconnections to the server without losing the session. Provides methods for low-level network control (sending/awaiting packets), high-level methods for awaiting bot connection states, and more.
* **High-Level Bot**: A bot built on top of the client that automatically loads built-in plugins providing high-level API methods for controlling the bot and updating data. It automatically initializes the core world architecture described above as the foundation for storing server world information.
* **Built-in Plugins**: Built-in plugins loaded by the high-level bot that handle communication between the client and the server via protocol packets. These plugins implement both synchronization of the local world class and dispatching actions to the server via the API, emulating a real game client.

### Codecs

Built-in helper classes acting as codecs for decoding buffers both network buffers used in **bedrock-protocol** and local storage buffers used for storage in **LevelDB** format.