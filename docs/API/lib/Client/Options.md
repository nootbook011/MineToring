[**minetoring**](../../README.md)

***

[minetoring](../../README.md) / lib/Client/Options

## default

> **default**: \{ `botDir`: `string`; `chatHistorySize`: `number`; `clientConnectTimeout`: `number`; `fastLoading`: `boolean`; `host`: `string`; `ignoreProtocolErrors`: `boolean`; `loadingTimeout`: `number`; `logging`: \{ `level`: `number`; `logToFile`: `boolean`; \}; `offline`: `boolean`; `physics`: `boolean`; `pingBeforeConnect`: `boolean`; `port`: `number`; `session`: \{ `pfid`: `string`; `ssignid`: `string`; `uuid`: `string`; `xuid`: `string`; \}; `settings`: \{ `cache`: `boolean`; `viewDistance`: `number`; \}; `skin`: \{ `armSize`: `"wide"` \| `"slim"`; `capePath`: `string`; `officialSkinName`: `string`; `skinPath`: `string`; \}; `username`: `string`; `version`: `string`; \}

Object with basic bot options that contains all known options fields for the bot and built-in plugins.

### Type Declaration

#### botDir

> **botDir**: `string` = `''`

all packets, all logs and other bot cache saved here

#### chatHistorySize

> **chatHistorySize**: `number` = `50`

Plugin: `ChatModule`
- The number of maximum cached chat messages in the game.
- When overflowing, the oldest message is deleted from the array.
- If 0, caching will be disabled.

#### clientConnectTimeout

> **clientConnectTimeout**: `number` = `9000`

time in ms, how long will the bot wait for a response from the server to connect

#### fastLoading

> **fastLoading**: `boolean` = `false`

delay between requesting data from server is reduced, which speeds up loading, but can cause problems if the server uses anti-bots plugins or proxy.

#### host

> **host**: `string` = `"127.0.0.1"`

#### ignoreProtocolErrors

> **ignoreProtocolErrors**: `boolean` = `true`

Ignore all bedrock-protocol lib errors.

#### loadingTimeout

> **loadingTimeout**: `number` = `180000`

time in ms after how long from the start of loading phase, the bot will exit automatically if the loading is still not completed.

#### logging

> **logging**: \{ `level`: `number`; `logToFile`: `boolean`; \}

##### logging.level

> **level**: `number` = `1`

0 - full logging, 1 - info, 2 - warns, 3 - errors, 4 - disabled

##### logging.logToFile

> **logToFile**: `boolean` = `false`

if true, logging to bot Directory

#### offline

> **offline**: `boolean` = `true`

#### physics

> **physics**: `boolean` = `false`

Plugin: `PhysicsModule` 
- If true, the bot will emulate the physics of Minecraft bedrock.

#### pingBeforeConnect

> **pingBeforeConnect**: `boolean` = `true`

Pings the server before connecting, if you or the server have problems with network, it is recommended to switch to false.

#### port

> **port**: `number` = `19132`

#### session

> **session**: \{ `pfid`: `string`; `ssignid`: `string`; `uuid`: `string`; `xuid`: `string`; \}

##### session.pfid

> **pfid**: `string` = `""`

##### session.ssignid

> **ssignid**: `string` = `""`

##### session.uuid

> **uuid**: `string` = `""`

##### session.xuid

> **xuid**: `string` = `""`

#### settings

> **settings**: \{ `cache`: `boolean`; `viewDistance`: `number`; \}

##### settings.cache

> **cache**: `boolean` = `true`

##### settings.viewDistance

> **viewDistance**: `number` = `5`

#### skin

> **skin**: \{ `armSize`: `"wide"` \| `"slim"`; `capePath`: `string`; `officialSkinName`: `string`; `skinPath`: `string`; \}

Plugin: `SkinManager`
- Allows you to customize the skin from the settings.
- if one of the skin files is large, it is recommended to use `async bot.skin.loadSkin` method to avoid problems with asynchronous loading.

##### skin.armSize

> **armSize**: `"wide"` \| `"slim"` = `'wide'`

##### skin.capePath

> **capePath**: `string` = `''`

##### skin.officialSkinName

> **officialSkinName**: `string` = `''`

the name of one of the official Minecraft characters to load his skin (for example, Alex, Steve, etc.)

##### skin.skinPath

> **skinPath**: `string` = `''`

#### username

> **username**: `string` = `"player"`

bots username on the server

#### version

> **version**: `string` = `""`

The version of the target server, if the bot cannot detect it automatically, it is recommended to fill in this field yourself.
