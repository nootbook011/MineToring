# Events API - MineToring

Документация всех событий, которые могут вызываться внутри `.events` всех классов фреймворка, для которых это возможно.

---

## CustomPClient

### `tick`

Вызывается после обработки одного программного тика. Не синхронизирован с тиками сервера и не рекомендуется к использованию в игровой логике.

### `physicsTick`

Plugin: `PhysicsModule`

Вызывается при обработке физического тика игры, синхронизирован с тиками сервера.

### `server_ready`

Plugin: `ClientPacketSession`

Вызывается, когда сервер готов начать обработку спавна бота-игрока в мире.

---

## BedrockBot

### `newClient(client)`

Вызывается, когда класс бота создает новый низкоуровневый клиент.

- `client`: [`customPClient`](../API/lib/Client/CustomPClient.md)

### `status(status)`

Вызывается, когда бот переходит в новый статус подключения.

- `status`: `number` Новый статус подключения.

### `chat(object)`

Plugin: `ChatModule`

Вызывается при каждом новом сообщении в игровом чате.

- `object`: 
    - `type`: `string` Тип сообщения в чате, например `chat`, если это обычное сообщение от игрока, или `json`, если это системное сообщение.
    - `from`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)|`undefined`: Отправитель сообщения: если сообщение пришло не от игрока или сервер не передал отправителя, то `undefined`, иначе класс игрока, который написал это сообщение.
    - `text`: `string` Конечный текст сообщения, уже переведенный и обработанный конечный текст.
    - `rawText`: `string` Сырой текст сообщения, который изначально пришел в пакете. Лучше не используйте этот вариант для отображения данных пользователю.

### `command_result(object)`

Plugin: `ChatModule`

Результат выполнения команды; обычно отправляется сервером в ответ на отправку команды.

- `object`: 
    - `from`: `string` Тип отправителя исходной команды, обычно это `Player`.
    - `output`: `object[]` 
        - `success`: `boolean` Результат выполнения команды.
        - `message`: `string` Переведенное сообщение об успешном или провальном выполнении команды.
        - `rawMessage`: `string` Сырой **translateId** для вывода соответствующего сообщения о выполнении команды. Лучше не используйте этот вариант для отображения данных пользователю.

### `playerJoin(player)`

Plugin: `ClientPacketSession`

Вызывается, когда новый игрок подключается к серверу.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

### `playerLeave(player)`

Plugin: `ClientPacketSession`

Вызывается, когда игрок отключается от сервера.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

---

## BedrockWorld

### `time(time)`

Вызывается при изменении игрового времени мира.

- `time`: `number` Новое время в тиках.

### `changeRain(rain)`

Вызывается при изменении состояния дождя в мире.

- `rain`: `boolean` Новое состояние дождя.

### `changeThunder(thunder)`

Вызывается при изменении состояния грозы в мире.

- `thunder`: `boolean` Новое состояние грозы.

### `experiments(experiments)`

Вызывается при обновлении объекта с экспериментами мира.

- `experiments`: `object`

### `gamerules(gamerules)`

Вызывается при обновлении объекта с игровыми правилами мира.

- `gamerules`: `object`

### `settings(settings)`

Вызывается при обновлении объекта с настройками мира.

- `settings`: `object`

### `newPlayer(player)`

Вызывается при добавлении нового игрока в мир.

- `player`: [`BedrockPlayer`](../API/core/World/Entities/BedrockPlayer.md)

### `newItem(itemEntity)`

Вызывается при добавлении нового выпавшего предмета в мир.

- `itemEntity`: [`BedrockItemEntity`](../API/core/World/Entities/BedrockItemEntity.md)

### `newEntity(entity)`

Вызывается при добавлении новой сущности в мир.

- `entity`: [`BedrockEntity`](../API/core/World/Entities/BedrockEntity.md)

### `entityDespawn(entity)`

Вызывается при удалении сущности из мира.

- `entity`: [`BedrockEntity|BedrockPlayer|BedrockItemEntity`](../API/core/World/Entities/BedrockEntity.md)

### `dimensionCreate(dimension)`

Вызывается при добавлении нового измерения в мир.

- `dimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)

### `entityEat(entity)`

Plugin: `ClientPacketSession`

Вызывается, когда сущность ест что-либо. Например: игрок ест еду, кормит корову или овца жуёт траву.

- `entity`: [`BedrockEntity|BedrockPlayer`](../API/core/World/Entities/BedrockEntity.md)

### `entityLove(entity)`

Plugin: `ClientPacketSession`

Вызывается, когда сущность размножается с другой сущностью в результате кормления обоих.

- `entity`: [`BedrockEntity`](../API/core/World/Entities/BedrockEntity.md)

### `entityAnimate(entity, actionId)`

Plugin: `ClientPacketSession`

Вызывается, когда у сущности срабатывает анимация, в большинстве случаев это игрок, машущий рукой.

- `entity`: [`BedrockEntity|BedrockPlayer`](../API/core/World/Entities/BedrockEntity.md)
- `actionId`: `number` Id анимации сущности.

### `particle(position, particle_name)`

Plugin: `ClientPacketSession`

Вызывается, когда в мире появляется частица; работает не для всех частиц.

- `position`: `{ x, y, z }` Координаты Vector3, где появилась частица.
- `particle_name`: `string` Название частицы.

---

## BedrockDimension

### `blockUpdate(newBlock, oldBlock, position)`

Вызывается при обновлении блока в измерении.

- `newBlock`: `object` Данные нового блока из регистра измерения.
- `oldBlock`: `object` Данные старого блока из регистра измерения.
- `position`: `{ x, y, z }` Координаты блока, который был обновлен.

### `blockNBTUpdate(newNBT, oldNBT, position)`

Вызывается при обновлении Entity NBT блока в измерении.

- `newNBT`: `object` Новые Entity NBT данные блока измерения.
- `oldNBT`: `object` Старые Entity NBT данные блока измерения.
- `position`: `{ x, y, z }` Координаты блока, который был обновлен.

### `biomeUpdate(newBiome, oldBiome, position)`

Вызывается при обновлении биома в измерении.

- `newBiome`: `object` Данные нового биома из регистра измерения.
- `oldBiome`: `object` Данные старого биома из регистра измерения.
- `position`: `{ x, y, z }` Координаты биома, который был обновлен.

### `chunkLoaded(chunk)`

Plugin: `SubChunkHandler`

Вызывается, когда сетевой обработчик запросил все подчанки конкретного чанка у сервера.

- `chunk`: [`BedrockChunk`](../API/core/World/BedrockChunk.md) Чанк, чьи подчанки были запрошены.

---

## BedrockEntity

### `dimension(newDimension, oldDimension)`

Вызывается, когда сущность меняет измерение.

- `newDimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)
- `oldDimension`: [`BedrockDimension`](../API/core/World/BedrockDimension.md)

### `despawn`

Вызывается, когда сущность удаляется из мира.

### `move(position)`

Вызывается, когда сущность меняет свою позицию в мире.

- `position`: `{ x, y, z }` Новая позиция.

### `rotate(rotation)`

Вызывается, когда сущность меняет свой поворот в мире.

- `rotation`: `{ x, y, z }` Новый поворот.

### `states(states)`

Вызывается при обновлении объекта с состояниями сущности.

- `states`: `object`

### `attributes(attributes)`

Вызывается при обновлении объекта с атрибутами сущности.

- `attributes`: `object`

### `{AttributeName}Change(newValue, oldValue)`

Вызывается при обновлении определенного атрибута сущности.

Название генерируется из строки с названием атрибута, из которой убраны префиксы `minecraft:` и `player.`.

Пример: `minecraft:player.hunger` > `hunger`

- `newValue`: `number` Новое значение.
- `oldValue`: `number` Старое значение.

### `eating`

Plugin: `ClientPacketSession`

Вызывается, когда сущность ест что-либо. Например: игрок ест еду, кормит корову или овца жуёт траву.

### `love`

Plugin: `ClientPacketSession`

Вызывается, когда сущность размножается с другой сущностью в результате кормления обоих.

### `animate(actionId)`

Plugin: `ClientPacketSession`

Вызывается, когда у сущности срабатывает анимация, в большинстве случаев это игрок, машущий рукой.

- `actionId`: `number` Id анимации сущности.

## BedrockPlayer

### `leave`

Вызывается, когда игрок покидает мир.

### `permission(newPermission, oldPermission)`

Вызывается при обновлении прав игрока.

- `newPermission`: `number` Новые права игрока.
- `oldPermission`: `number` Старые права игрока.

### `gamemode(newGamemode, oldGamemode)`

Вызывается при обновлении режима игры игрока.

- `newGamemode`: `number` Новый режим игры.
- `oldGamemode`: `number` Старый режим игры.

### `abilities(abilities)`

Вызывается при обновлении объекта со способностями игрока.

- `abilities`: `object`