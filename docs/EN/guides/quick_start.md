# Quick Start

How to start writing your own bot for **Minecraft Bedrock** using the **MineToring** framework.

## Introduction

First, you need to know how the bot itself is implemented in **MineToring**.

`Bot` (`BedrockBot`) is the main bot class.

Those who have used `mineflayer` know that there the bot is an `EventEmitter` class, on which the library attaches its methods and properties via built-in plugins, and they represent the entire API. Here it is different: the bot is a full-fledged standalone class; the bot also has its own `EventEmitter`, but it is located in a separate property: `.events`.

The `BedrockBot` class internally is semantically similar to the `createBot` function from `mineflayer`: it loads built-in plugins. But, unlike `mineflayer`, here plugins perform only a processing function, not primary storage. The main storage classes (for example, the world) are loaded separately — before the plugins.

That is, first `BedrockBot` prepares data stores: `registry`, `world`, `playerList`. Then it loads plugins that interact with these stores.

### TL;DR

**BedrockBot** is a standalone class that first loads data stores, then plugins that work with those stores.

Analogy with `mineflayer`: it is `createBot`, but the world and player list are loaded by the `Bot` itself, not by a plugin.

## First Connection

Now that we know how `BedrockBot` is structured, we can go deeper into how it connects to the server.

The `BedrockBot` class inherits from `BaseBedrockBot`. If `BedrockBot` is responsible for initializing where and how data from the server will be processed and stored, then `BaseBedrockBot` is responsible for how we connect to the server. It stores all the main connection management methods.

The class is initialized and configured by the asynchronous `.init()` method. Connection settings and custom plugins are passed to it. The configuration can be partially described or omitted entirely: the class will take default settings from [`Options.js`](/src/lib/Client/Options.js) and apply them to fields you did not configure.

Example call:

```javascript
await bot.init({ host: "127.0.0.1", port: 19132 }, [MyPlugin])
```

After calling `.init()`, the bot is ready to connect - you can call `await bot.connect()` to start the connection process to the server.

The main thing in `BaseBedrockBot` is the connection state machine. There are four states in total:

1. **Disconnected.**
2. **Connecting.**
3. **Connect.**
4. **Spawned.**

**Disconnected** is the default client state, immediately after creation and initialization.

The bot transitions to the **Connecting** state only after an explicit call to `.connect()`.

The last two states are more complex: they are handled by the internal low-level `Client` class from `bedrock-protocol` (an analog of `node-minecraft-protocol`):

- The **Connect** state is set only after explicit confirmation by the client - the `"join"` event.
- The **Spawned** state is also set by the client, but after the `"spawn"` event.

At the same time, the state machine guarantees a strict order from 1 to 4. If the `"spawn"` event arrives before `"join"`, the bot first transitions to the **Connect** state, and only then to **Spawned**.

You can find out the current bot state via the `.status` property. When the status changes, the bot emits a `"status"` event with the status number from the `statusList` enum object.

`BaseBedrockBot` has several important asynchronous methods for connection with the common prefix `waitUntil*`. For example, `waitUntilSpawn` - the name speaks for itself: it returns a `Promise` that resolves after the **Spawned** status is reached. The same methods exist for the other three statuses. Full list: `waitUntilSpawn`, `waitUntilConnect`, `waitUntilConnecting`, `waitUntilDisconnect`.

The final method is `.disconnect()`. It works only after transitioning to the connection state, that is, after calling `.connect()`, and, as the name suggests, disconnects the bot from the target server.

There is also an auxiliary asynchronous method `.ping()`: it pings the server and returns superficial data about it. It is usually used only inside other `BaseBedrockBot` methods - for example, it pings the server before connecting if `pingBeforeConnect = true` is enabled in the bot settings.

### TL;DR

`BedrockBot` inherits from `BaseBedrockBot`. It has the methods:

- `async .init()` — initializes settings and custom plugins;
- `async .connect()` — connects to the server;
- `async .waitUntilSpawn()` — returns a promise that waits for the bot to spawn on the server;
- `.disconnect()` — disconnects from the server.

It also has a state machine:

1. Disconnected.
2. Connecting.
3. Connected.
4. Spawned.

For each status there is a corresponding `async .waitUntil*` method (`Spawn`, `Connect`, `Connecting`, `Disconnect`). The current status is `.status`; when the status changes, a `"status"` event is emitted with the new status as a parameter.

## Connection Example

```javascript
import { Bot, sleep } from "minetoring"

const bot = new Bot()

await bot.init({
    host: "127.0.0.1",
    port: 19132,
    // By default username is `player`.
})

await bot.connect()
await bot.waitUntilSpawn()

bot.chat.send("Hello World!")
await sleep(500)

bot.disconnect()
```

## Accessing the API through Bot

After successfully connecting to the server, the data inside the `BedrockBot` class can be used: all plugins are initialized, and the data inside the classes is synchronized with the server. Full list of `BedrockBot` fields:

- [`world`](/docs/API/core/World/BedrockWorld.md): stores `BedrockWorld`. All data about the server world (blocks, entities, settings, and game events) is stored in this class architecture.
- [`playerList`](/docs/API/lib/Storage/PlayerList.md): a `map` class with information about the full list of server players, even those outside the bot's field of view.
- [`player`](/docs/API/core/World/Entities/BedrockPlayer.md): an instance of `BedrockPlayer`, the local player class, that is, the player belonging to the bot; it physically represents the bot in the world.
- [`skin`](/docs/API/lib/Client/Modules/SkinManager/SkinManager.md): set by the `SkinModule` plugin; provides an API for customizing the bot player's skin on the server.
- [`chat`](/docs/API/lib/Client/Modules/ChatModule.md): set by the `ChatModule` plugin; provides an API for interacting with the server chat: sending messages, commands, and chat history.
- [`actions`](/docs/API/lib/Client/Modules/ActionsModule.md): set by the `ActionsModule` plugin; provides an API for respawning the player after death and moving around the world if the `physics` setting is enabled in the bot configuration or `PhysicsModule` is loaded.

## Conclusion

This was the foundation for starting to create your own bot with MineToring. 

### **What next?**

- Real **code examples** in [`examples/`](/examples/)
- **API documentation** for **classes and plugins** in [`docs/API/`](/docs/API/README.md)
- **API documentation** for **events in classes** in [`events_api.md`](../events_api.md)