# Creator Skills

[English](README.md) · [Українською](README.uk.md) · [Скачать ZIP](https://github.com/KraVa1499/creator-skills/archive/refs/heads/main.zip) · [Источники и лицензии](SOURCES.md)

**20 скиллов для Codex и Antigravity** из 7 открытых репозиториев. Выбери задачу, открой инструкцию и попробуй запрос из соседней колонки.

[Игры · 6](#games)　/　[Диаграммы · 4](#diagrams)　/　[Дизайн · 4](#design)　/　[Blender · 4](#blender)　/　[Obsidian · 2](#notes)

## Выбери скилл для дизайна по примеру

Один этап ралли и четыре разные задачи. Нажми на изображение, чтобы увидеть запрос, код и команду установки.

| **11 · Лендинг** · [frontend-design](examples/sierra-pass/README.ru.md#frontend-design) | **12 · Шрифты и палитра** · [ui-ux-pro-max](examples/sierra-pass/README.ru.md#ui-ux-pro-max) |
|:---|:---|
| [![Лендинг](examples/sierra-pass/shots/11-landing.jpg)](examples/sierra-pass/README.ru.md#frontend-design) | [![Шрифты и палитра](examples/sierra-pass/shots/12-style.jpg)](examples/sierra-pass/README.ru.md#ui-ux-pro-max) |
| **13 · Интерфейс гонки** · [game-ui-ux](examples/sierra-pass/README.ru.md#game-ui-ux) | **14 · Тест мобильного меню** · [webapp-testing](examples/sierra-pass/README.ru.md#webapp-testing) |
| [![Интерфейс гонки](examples/sierra-pass/shots/13-hud.jpg)](examples/sierra-pass/README.ru.md#game-ui-ux) | [![Тест мобильного меню](examples/sierra-pass/shots/14-test.jpg)](examples/sierra-pass/README.ru.md#webapp-testing) |

<details>
<summary>Попроси агента выбрать один скилл</summary>

> Мне нужен лендинг для автогонок. Изучи раздел design в https://github.com/KraVa1499/creator-skills и выбери подходящий скилл. Проверь, что уже установлено. Если его нет, установи только выбранный скилл в текущий проект. Сохрани существующие файлы. Назови скилл и проверь установку.

</details>

## Установка

Понадобится [Node.js 22 или новее](https://nodejs.org/). Скачай и распакуй ZIP. В Windows дважды щёлкни по **Install-All.cmd**, чтобы установить весь набор.

Чтобы выбрать отдельные скиллы, открой терминал в распакованной папке и выполни нужную команду.

| Действие | Команда |
|---|---|
| Посмотреть, что установится, без внесения изменений | `node install.mjs --all --dry-run` |
| Установить все 20 скиллов | `node install.mjs --all` |
| Выбрать две категории | `node install.mjs games diagrams` |
| Установить один скилл | `node install.mjs camera-systems` |
| Установить только в существующий проект | `node install.mjs design --project "../my-project"` |
| Проверить файлы и лицензии | `node install.mjs --check` |

[Codex](https://developers.openai.com/codex/skills/) и [Antigravity](https://antigravity.google/docs/customization-discovery/) читают скиллы из общей папки `~/.agents/skills`. Другие совместимые агенты тоже могут их видеть. Параметр `--project` указывает установщику использовать папку `.agents/skills` внутри проекта. Открой новую сессию и укажи название скилла в запросе.

**Попробуй** · Используй camera-systems. Объясни, почему камера дёргается на выходе из поворота. Предложи одно изменение, которое я могу проверить.

## Поиск по задаче

Скилл — это папка с инструкциями, иногда со скриптами и примерами. Нажми на название, чтобы прочитать инструкцию в сборке. Стрелка ведёт к той же версии в репозитории автора. Ниже переведены задачи и примеры запросов. Сами скиллы сохранены на языке оригинала.

<a id="games"></a>

### Игры

`node install.mjs games`

| # | Задача | Скилл | Пример запроса |
|---|---|---|---|
| 01 | Запустить 2D-игру в Phaser | [phaser-core](skills/phaser-core/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/phaser-core) | Собери сцену с игроком и финишем. Дважды перезапусти её и проверь, не обрабатывается ли одно нажатие дважды. |
| 02 | Настроить 3D-сцену в Three.js | [threejs-scene-setup](skills/threejs-scene-setup/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/threejs-scene-setup) | Добавь трассу и перспективную камеру. Настрой сцену так, чтобы при повороте телефона в вертикальное положение трасса оставалась в кадре. |
| 03 | Найти ошибку в Blueprint для UE5 | [unreal-blueprints](skills/unreal-blueprints/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unreal/unreal-blueprints) | Чекпоинт срабатывает дважды. Проследи за событиями overlap и покажи, какие узлы Blueprint нужно изменить. |
| 04 | Исправить столкновения в Unity | [unity-physics](skills/unity-physics/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unity/unity-physics) | На большой скорости мяч пролетает сквозь стену. Проверь коллайдеры и режимы обнаружения столкновений, прежде чем менять шаг физики. |
| 05 | Убрать рывки камеры в игре | [camera-systems](skills/camera-systems/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/camera-systems) | Настрой камеру так, чтобы на повороте было видно дорогу впереди. Сравни один и тот же поворот при 30 и 60 кадрах в секунду. |
| 06 | Протестировать браузерную игру | [web-game-playtest](skills/web-game-playtest/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/web-game-playtest) | Начни раунд, подбери одну монету и перезапусти игру. После каждого действия запиши счёт и сделай скриншот. |

<a id="diagrams"></a>

### Диаграммы

`node install.mjs diagrams`

| # | Задача | Скилл | Пример запроса |
|---|---|---|---|
| 07 | Построить диаграмму Ганта в Mermaid | [mermaid-diagrams](skills/mermaid-diagrams/SKILL.md) [↗](https://github.com/softaworks/agent-toolkit/tree/3027f20f3181758385a1bb8c022d4041dfb4de84/skills/mermaid-diagrams) | Составь диаграмму Ганта в Mermaid по этапам из брифа. Отдельно укажи, где не хватает дат. |
| 08 | Создать редактируемую схему draw.io | [draw-io-diagram-generator](skills/draw-io-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/draw-io-diagram-generator) | Покажи путь от сценария до финального рендера в файле .drawio. Отметь, на какой этап возвращается монтаж после правок. |
| 09 | Нарисовать развилки сюжета в Excalidraw | [excalidraw-diagram-generator](skills/excalidraw-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/excalidraw-diagram-generator) | Сделай редактируемую карту квеста в формате .excalidraw. В ней две точки выбора и три концовки. |
| 10 | Собрать доску в Obsidian Canvas | [json-canvas](skills/json-canvas/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/json-canvas) | Собери раскадровку в файле .canvas. Свяжи шесть заметок о сценах в порядке показа. |

<a id="design"></a>

### Дизайн

`node install.mjs design`

[Открыть четыре примера с запросами](examples/sierra-pass/README.ru.md)

| # | Задача | Скилл | Пример запроса |
|---|---|---|---|
| 11 | Оформить лендинг | [frontend-design](skills/frontend-design/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design) | Сделай страницу портфолио с одним кадром на всю ширину. Проверь, легко ли прочитать название проекта на телефоне. |
| 12 | Подобрать шрифты, цвета и элементы интерфейса | [ui-ux-pro-max](skills/ui-ux-pro-max/SKILL.md) [↗](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/336a501bafa5d34c3d91f39b45d35636d410252b/.claude/skills/ui-ux-pro-max) | Сравни две палитры и две пары шрифтов для видеоредактора. Покажи, как выглядят выбранные и недоступные элементы. |
| 13 | Спроектировать меню и HUD игры | [game-ui-ux](skills/game-ui-ux/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/game-ui-ux) | Размести счётчик кругов и спидометр на экране телефона так, чтобы пальцы игрока не закрывали показатели. |
| 14 | Проверить сайт в Playwright | [webapp-testing](skills/webapp-testing/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing) | Протестируй меню при ширине экрана 390 и 1440 пикселей. Сохрани скриншоты и перечисли кнопки, которые перестали реагировать. |

<a id="blender"></a>

### Blender

`node install.mjs blender`

| # | Задача | Скилл | Пример запроса |
|---|---|---|---|
| 15 | Проверить сцену Blender | [blender-core](skills/blender-core/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-core) | Проверь сохранённую сцену. Укажи активную камеру, разрешение и диапазон кадров. Оставь файл без изменений. |
| 16 | Проверить кадрирование в движении | [blender-camera-framing](skills/blender-camera-framing/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-camera-framing) | Найди первый кадр, в котором шлем выходит за границы вертикального видео 9:16. Предложи, как поправить камеру. |
| 17 | Проверить модель перед экспортом | [blender-asset-qa](skills/blender-asset-qa/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-asset-qa) | Найди перевёрнутые нормали, отсутствующие текстуры и детали, которые висят в воздухе. Перечисли проблемные объекты. |
| 18 | Оптимизировать модель для игры | [blender-game-optimization](skills/blender-game-optimization/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-game-optimization) | Посчитай треугольники и оцени расход памяти на текстуры. Предложи лимиты для каждого уровня детализации и укажи, где может пострадать силуэт. |

<a id="notes"></a>

### Obsidian

`node install.mjs notes`

| # | Задача | Скилл | Пример запроса |
|---|---|---|---|
| 19 | Связать заметки в Obsidian | [obsidian-markdown](skills/obsidian-markdown/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-markdown) | Преврати этот план в заметку о проекте. Добавь ссылки на исходные файлы и выдели открытые вопросы в отдельный блок. |
| 20 | Собрать проекты в Obsidian Bases | [obsidian-bases](skills/obsidian-bases/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-bases) | Создай файл .base со списком активных проектов по сроку сдачи. Оставь в списке проекты без даты. |

## Перед запуском

- Установщик работает офлайн. Он сверяет файлы с [catalog.json](catalog.json), копирует их и проверяет копии. Он не запускает сторонние скрипты и не устанавливает другие программы. Перед использованием просмотри скрипты.
- При глобальной установке пропускаются одноимённые папки в общем каталоге, каталогах Codex и Antigravity и стандартном плагине Obsidian. Если скилл уже есть в одном приложении, во втором он может остаться недоступным. В режиме `--project` установщик проверяет только папку проекта. Существующие папки остаются без изменений.
- Для тестов браузерных игр нужны Node.js и Playwright, для проверки сайтов — Python и Playwright. Поиск в UI/UX Pro Max использует Python. Для работы в игровом движке понадобится сам движок.
- Инструменты Blender рассчитаны на Blender 5.2 LTS или 5.3. Для фонового запуска нужен Python 3.9 или новее. Специализированные скиллы Blender автоматически добавляют blender-core, а оптимизация моделей также добавляет blender-asset-qa. В исходных инструкциях могут упоминаться дополнительные скиллы за пределами этой подборки.
- Команда `node --test test/install.test.mjs` проверяет установку и целостность файлов. Качество результата зависит от агента и проекта.

## Что ещё посмотреть

Эти проекты устанавливаются отдельно.

- [HyperFrames](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) · Видео и анимация на HTML. Перед запуском прочитай примечание об отправке данных об использовании.
- [Remotion](https://github.com/remotion-dev/skills) · Работа с видео в React.
- [Impeccable](https://github.com/pbakaus/impeccable) · Анализ и доработка интерфейсов.

Подборку собрал [KraVa1499](https://github.com/KraVa1499). Авторы скиллов указаны в [списке источников и лицензий](SOURCES.md).
