[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / lib/Client/BaseBedrockBot

## statusList

All the statuses of the bot, where the names are the keys and the status indexes are the values.

### Enumeration Members

#### Connect

> **Connect**: `2`

#### Connecting

> **Connecting**: `1`

#### Disconnected

> **Disconnected**: `0`

#### Spawned

> **Spawned**: `3`

***

## statusListById

All the statuses of the bot, where the names are indexes of statuses and the keys are string names.

### Enumeration Members

#### 0

> **0**: `"Disconnected"`

#### 1

> **1**: `"Connecting"`

#### 2

> **2**: `"Connect"`

#### 3

> **3**: `"Spawned"`

***

## BaseBedrockBot

Main class for bots.

Implements a headless client that connects to the target Minecraft Bedrock Edition server
and allows you to send and receive game protocol packets to interact with the server.

- It has a built-in status machine.
- Saves the offline session of the bot for the server.
- Allows you to reconnect to the server without recreating the class.
- Uses a custom low-level `Client` class from the `bedrock-protocol` library

### Extends

- [`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins)

### Extended by

- [`BedrockBot`](BedrockBot.md#bedrockbot)

### Constructors

#### Constructor

> **new BaseBedrockBot**(): [`BaseBedrockBot`](#basebedrockbot)

##### Returns

[`BaseBedrockBot`](#basebedrockbot)

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`constructor`](../../core/Storage/BedrockPlugins.md#constructor)

### Properties

#### client

> **client**: [`CustomPClient`](CustomPClient.md#custompclient)

Low-level `bedrock-protocol` client, it is not recommended to change anything if you do not know what it does.

#### customLoginPacket

> **customLoginPacket**: \{ \} = `{}`

Custom fields of the client's login packet, is not recommended to be changed if you do not know what it does.

#### events

> **events**: `EventEmitter`\<`any`\>

#### options

> **options**: \{ `botDir`: `string`; `chatHistorySize`: `number`; `clientConnectTimeout`: `number`; `fastLoading`: `boolean`; `host`: `string`; `ignoreProtocolErrors`: `boolean`; `loadingTimeout`: `number`; `logging`: \{ `level`: `number`; `logToFile`: `boolean`; \}; `offline`: `boolean`; `physics`: `boolean`; `pingBeforeConnect`: `boolean`; `port`: `number`; `session`: \{ `pfid`: `string`; `ssignid`: `string`; `uuid`: `string`; `xuid`: `string`; \}; `settings`: \{ `cache`: `boolean`; `viewDistance`: `number`; \}; `skin`: \{ `armSize`: `"wide"` \| `"slim"`; `capePath`: `string`; `officialSkinName`: `string`; `skinPath`: `string`; \}; `username`: `string`; `version`: `string`; \}

##### botDir

> **botDir**: `string` = `''`

all packets, all logs and other bot cache saved here

##### chatHistorySize

> **chatHistorySize**: `number` = `50`

Plugin: `ChatModule`
- The number of maximum cached chat messages in the game.
- When overflowing, the oldest message is deleted from the array.
- If 0, caching will be disabled.

##### clientConnectTimeout

> **clientConnectTimeout**: `number` = `9000`

time in ms, how long will the bot wait for a response from the server to connect

##### fastLoading

> **fastLoading**: `boolean` = `false`

delay between requesting data from server is reduced, which speeds up loading, but can cause problems if the server uses anti-bots plugins or proxy.

##### host

> **host**: `string` = `"127.0.0.1"`

##### ignoreProtocolErrors

> **ignoreProtocolErrors**: `boolean` = `true`

Ignore all bedrock-protocol lib errors.

##### loadingTimeout

> **loadingTimeout**: `number` = `180000`

time in ms after how long from the start of loading phase, the bot will exit automatically if the loading is still not completed.

##### logging

> **logging**: \{ `level`: `number`; `logToFile`: `boolean`; \}

###### logging.level

> **level**: `number` = `1`

0 - full logging, 1 - info, 2 - warns, 3 - errors, 4 - disabled

###### logging.logToFile

> **logToFile**: `boolean` = `false`

if true, logging to bot Directory

##### offline

> **offline**: `boolean` = `true`

##### physics

> **physics**: `boolean` = `false`

Plugin: `PhysicsModule` 
- If true, the bot will emulate the physics of Minecraft bedrock.

##### pingBeforeConnect

> **pingBeforeConnect**: `boolean` = `true`

Pings the server before connecting, if you or the server have problems with network, it is recommended to switch to false.

##### port

> **port**: `number` = `19132`

##### session

> **session**: \{ `pfid`: `string`; `ssignid`: `string`; `uuid`: `string`; `xuid`: `string`; \}

###### session.pfid

> **pfid**: `string` = `""`

###### session.ssignid

> **ssignid**: `string` = `""`

###### session.uuid

> **uuid**: `string` = `""`

###### session.xuid

> **xuid**: `string` = `""`

##### settings

> **settings**: \{ `cache`: `boolean`; `viewDistance`: `number`; \}

###### settings.cache

> **cache**: `boolean` = `true`

###### settings.viewDistance

> **viewDistance**: `number` = `5`

##### skin

> **skin**: \{ `armSize`: `"wide"` \| `"slim"`; `capePath`: `string`; `officialSkinName`: `string`; `skinPath`: `string`; \}

Plugin: `SkinManager`
- Allows you to customize the skin from the settings.
- if one of the skin files is large, it is recommended to use `async bot.skin.loadSkin` method to avoid problems with asynchronous loading.

###### skin.armSize

> **armSize**: `"wide"` \| `"slim"` = `'wide'`

###### skin.capePath

> **capePath**: `string` = `''`

###### skin.officialSkinName

> **officialSkinName**: `string` = `''`

the name of one of the official Minecraft characters to load his skin (for example, Alex, Steve, etc.)

###### skin.skinPath

> **skinPath**: `string` = `''`

##### username

> **username**: `string` = `"player"`

bots username on the server

##### version

> **version**: `string` = `""`

The version of the target server, if the bot cannot detect it automatically, it is recommended to fill in this field yourself.

#### packets

> **packets**: [`PacketController`](Modules/PacketController.md#packetcontroller)

#### plugins

> **plugins**: \{ \} = `{}`

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`plugins`](../../core/Storage/BedrockPlugins.md#plugins)

#### registry

> **registry**: `any`

#### session

> **session**: [`BedrockSession`](CustomPClient.md#bedrocksession)

#### status

> **status**: `0` = `statusList.Disconnected`

#### version

> **version**: `any`

Version of the target server, only those versions that have their own protocol version.

#### statusList

> `static` **statusList**: `Readonly`\<\{ `Connect`: `2`; `Connecting`: `1`; `Disconnected`: `0`; `Spawned`: `3`; \}\>

### Accessors

#### isInit

##### Get Signature

> **get** **isInit**(): `boolean`

###### Returns

`boolean`

#### username

##### Get Signature

> **get** **username**(): `string`

###### Returns

`string`

### Methods

#### connect()

> **connect**(): `Promise`\<`void`\>

Connect client to target server

##### Returns

`Promise`\<`void`\>

#### createAndInitNewClient()

> **createAndInitNewClient**(): `void`

##### Returns

`void`

#### disconnect()

> **disconnect**(): `void`

Disconnect client from target server

##### Returns

`void`

#### getOrLoadPlugin()

> **getOrLoadPlugin**\<`T`\>(`plugin`, `name?`): `InstanceType`\<`T`\>

Returns the plugin if it is loaded, otherwise it loads it.

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name?

`string` = `undefined`

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`getOrLoadPlugin`](../../core/Storage/BedrockPlugins.md#getorloadplugin)

#### getPlugin()

> **getPlugin**\<`T`\>(`plugin`, `name?`): `InstanceType`\<`T`\>

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name?

`string` = `undefined`

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`getPlugin`](../../core/Storage/BedrockPlugins.md#getplugin)

#### hasPlugin()

> **hasPlugin**(`plugin`, `name?`): `boolean`

##### Parameters

###### plugin

`any`

###### name?

`any` = `undefined`

##### Returns

`boolean`

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`hasPlugin`](../../core/Storage/BedrockPlugins.md#hasplugin)

#### init()

> **init**(`options?`, `plugins?`): `Promise`\<`void`\>

Initializes the bot with the provided options and plugins. This method sets up the bot's version, initializes plugins, and prepares the client for connection.

##### Parameters

###### options?

Configuration options for the bot.

###### botDir?

`string` = `''`

all packets, all logs and other bot cache saved here

###### chatHistorySize?

`number` = `50`

Plugin: `ChatModule`
- The number of maximum cached chat messages in the game.
- When overflowing, the oldest message is deleted from the array.
- If 0, caching will be disabled.

###### clientConnectTimeout?

`number` = `9000`

time in ms, how long will the bot wait for a response from the server to connect

###### fastLoading?

`boolean` = `false`

delay between requesting data from server is reduced, which speeds up loading, but can cause problems if the server uses anti-bots plugins or proxy.

###### host?

`string` = `"127.0.0.1"`

###### ignoreProtocolErrors?

`boolean` = `true`

Ignore all bedrock-protocol lib errors.

###### loadingTimeout?

`number` = `180000`

time in ms after how long from the start of loading phase, the bot will exit automatically if the loading is still not completed.

###### logging?

\{ `level?`: `number`; `logToFile?`: `boolean`; \} = `...`

###### logging.level?

`number` = `1`

0 - full logging, 1 - info, 2 - warns, 3 - errors, 4 - disabled

###### logging.logToFile?

`boolean` = `false`

if true, logging to bot Directory

###### offline?

`boolean` = `true`

###### physics?

`boolean` = `false`

Plugin: `PhysicsModule` 
- If true, the bot will emulate the physics of Minecraft bedrock.

###### pingBeforeConnect?

`boolean` = `true`

Pings the server before connecting, if you or the server have problems with network, it is recommended to switch to false.

###### port?

`number` = `19132`

###### session?

\{ `pfid?`: `string`; `ssignid?`: `string`; `uuid?`: `string`; `xuid?`: `string`; \} = `...`

###### session.pfid?

`string` = `""`

###### session.ssignid?

`string` = `""`

###### session.uuid?

`string` = `""`

###### session.xuid?

`string` = `""`

###### settings?

\{ `cache?`: `boolean`; `viewDistance?`: `number`; \} = `...`

###### settings.cache?

`boolean` = `true`

###### settings.viewDistance?

`number` = `5`

###### skin?

\{ `armSize?`: `"wide"` \| `"slim"`; `capePath?`: `string`; `officialSkinName?`: `string`; `skinPath?`: `string`; \} = `...`

Plugin: `SkinManager`
- Allows you to customize the skin from the settings.
- if one of the skin files is large, it is recommended to use `async bot.skin.loadSkin` method to avoid problems with asynchronous loading.

###### skin.armSize?

`"wide"` \| `"slim"` = `'wide'`

###### skin.capePath?

`string` = `''`

###### skin.officialSkinName?

`string` = `''`

the name of one of the official Minecraft characters to load his skin (for example, Alex, Steve, etc.)

###### skin.skinPath?

`string` = `''`

###### username?

`string` = `"player"`

bots username on the server

###### version?

`string` = `""`

The version of the target server, if the bot cannot detect it automatically, it is recommended to fill in this field yourself.

###### plugins?

`any`[] = `[]`

Array with custom plugins

##### Returns

`Promise`\<`void`\>

#### loadPlugin()

> **loadPlugin**\<`T`\>(`plugin`, `name`, `safeLoad?`): `InstanceType`\<`T`\>

Loads a single plugin into the BedrockPlugins instance.

##### Type Parameters

###### T

`T` *extends* new (...`args`) => `any`

##### Parameters

###### plugin

`T`

###### name

`string`

###### safeLoad?

`boolean` = `false`

If a plugin with that name has already been loaded, returns false and does not overwrite it.

##### Returns

`InstanceType`\<`T`\>

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`loadPlugin`](../../core/Storage/BedrockPlugins.md#loadplugin)

#### loadPlugins()

> **loadPlugins**(`plugins`): `void`

Loads multiple plugins into the BedrockPlugins instance.

##### Parameters

###### plugins

`any`[] \| `Record`\<`string`, `any`\>

An object with plugin names as keys and plugin instances as values, or an array of plugin instances.

##### Returns

`void`

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`loadPlugins`](../../core/Storage/BedrockPlugins.md#loadplugins)

#### log()

> **log**(`type`, `message`, `logLevel?`): `void`

Logs a message with the specified type and log level. The log is created using the Logger plugin, printed to the console, and written to a file if configured.

##### Parameters

###### type

`string`

The type of the log message (e.g., 'debug', 'warn', 'error').

###### message

`string`

The message to log.

###### logLevel?

`number` = `-1`

The log level (default is -1).
- 0 - debug.
- 1 - info.
- 2 - warn.
- 3 - error.

##### Returns

`void`

#### ping()

> **ping**(): `Promise`\<`ServerAdvertisement`\>

Pings the target server to check if it's online and to retrieve its information, like motd, version or players online.

##### Returns

`Promise`\<`ServerAdvertisement`\>

#### unloadPlugin()

> **unloadPlugin**(`plugin`, `name?`): `boolean`

Unloads a plugin from the BedrockPlugins instance.

##### Parameters

###### plugin

`any`

###### name?

`string` = `undefined`

##### Returns

`boolean`

##### Inherited from

[`BedrockPlugins`](../../core/Storage/BedrockPlugins.md#bedrockplugins).[`unloadPlugin`](../../core/Storage/BedrockPlugins.md#unloadplugin)

#### updateOptions()

> **updateOptions**(`optionsInput`): `void`

##### Parameters

###### optionsInput

`any`

##### Returns

`void`

#### waitUntilConnect()

> **waitUntilConnect**(): `Promise`\<`any`\>

##### Returns

`Promise`\<`any`\>

#### waitUntilConnecting()

> **waitUntilConnecting**(): `Promise`\<`any`\>

##### Returns

`Promise`\<`any`\>

#### waitUntilDisconnect()

> **waitUntilDisconnect**(): `Promise`\<`any`\>

##### Returns

`Promise`\<`any`\>

#### waitUntilSpawn()

> **waitUntilSpawn**(): `Promise`\<`any`\>

##### Returns

`Promise`\<`any`\>
