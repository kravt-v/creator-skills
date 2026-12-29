# Creator Skills

[English](README.md) · [Русский](README.ru.md) · [Завантажити ZIP](https://github.com/KraVa1499/creator-skills/archive/refs/heads/main.zip) · [Джерела й ліцензії](SOURCES.md)

**20 скілів для Codex та Antigravity** із 7 відкритих репозиторіїв. Вибери задачу, відкрий скіл і спробуй запит у сусідній колонці.

[Ігри · 6](#games)　/　[Діаграми · 4](#diagrams)　/　[Дизайн · 4](#design)　/　[Blender · 4](#blender)　/　[Obsidian · 2](#notes)

## Вибери скіл для дизайну за прикладом

Один етап ралі й чотири різні задачі. Натисни на зображення, щоб побачити запит, код і команду встановлення.

| **11 · Лендинг** · [frontend-design](examples/sierra-pass/README.uk.md#frontend-design) | **12 · Шрифти й палітра** · [ui-ux-pro-max](examples/sierra-pass/README.uk.md#ui-ux-pro-max) |
|:---|:---|
| [![Лендинг](examples/sierra-pass/shots/11-landing.jpg)](examples/sierra-pass/README.uk.md#frontend-design) | [![Шрифти й палітра](examples/sierra-pass/shots/12-style.jpg)](examples/sierra-pass/README.uk.md#ui-ux-pro-max) |
| **13 · Інтерфейс гонки** · [game-ui-ux](examples/sierra-pass/README.uk.md#game-ui-ux) | **14 · Тест мобільного меню** · [webapp-testing](examples/sierra-pass/README.uk.md#webapp-testing) |
| [![Інтерфейс гонки](examples/sierra-pass/shots/13-hud.jpg)](examples/sierra-pass/README.uk.md#game-ui-ux) | [![Тест мобільного меню](examples/sierra-pass/shots/14-test.jpg)](examples/sierra-pass/README.uk.md#webapp-testing) |

<details>
<summary>Попроси агента вибрати один скіл</summary>

> Мені потрібен лендинг для автоперегонів. Переглянь розділ design у https://github.com/KraVa1499/creator-skills і вибери найдоречніший скіл. Перевір, що вже встановлено. Якщо його бракує, встанови лише цей скіл у поточний проєкт. Збережи наявні файли. Назви скіл і перевір встановлення.

</details>

## Встановлення

Потрібен [Node.js 22+](https://nodejs.org/). Завантаж і розпакуй ZIP. У Windows двічі клацни **Install-All.cmd**, щоб додати всю збірку.

Щоб вибрати частину скілів, відкрий термінал у розпакованій папці. Скопіюй лише потрібну команду.

| Дія | Команда |
|---|---|
| Попередній перегляд без змін | `node install.mjs --all --dry-run` |
| Встановити всі 20 | `node install.mjs --all` |
| Вибрати дві категорії | `node install.mjs games diagrams` |
| Встановити один скіл | `node install.mjs camera-systems` |
| Лише в окремий наявний проєкт | `node install.mjs design --project "../my-project"` |
| Звірити файли та ліцензії | `node install.mjs --check` |

[Codex](https://developers.openai.com/codex/skills/) та [Antigravity](https://antigravity.google/docs/customization-discovery/) читають `~/.agents/skills`. Інші сумісні агенти теж бачать скіли з цієї папки. Параметр `--project` вибирає локальну папку проєкту `.agents/skills`. Відкрий нову сесію й назви потрібний скіл у запиті.

**Спробуй** · Використай camera-systems. Поясни, чому камера смикається на виході з повороту. Запропонуй одну зміну, яку я можу перевірити.

## Пошук за задачею

Скіл — це папка з інструкціями, іноді зі скриптами й прикладами. Назва відкриває інструкцію в цій збірці, стрілка веде до оригіналу тієї самої версії.

<a id="games"></a>

### Ігри

`node install.mjs games`

| # | Задача | Скіл | Приклад запиту |
|---|---|---|---|
| 01 | Запустити 2D-гру в Phaser | [phaser-core](skills/phaser-core/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/phaser-core) | Зроби сцену з гравцем і фінішем. Двічі перезапусти її й перевір, чи не дублюються натискання. |
| 02 | Підготувати 3D-сцену в Three.js | [threejs-scene-setup](skills/threejs-scene-setup/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/threejs-scene-setup) | Додай трасу, перспективну камеру й адаптацію до розміру вікна. У портретній орієнтації траса має лишатися в кадрі. |
| 03 | Розібрати помилку в Blueprint UE5 | [unreal-blueprints](skills/unreal-blueprints/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unreal/unreal-blueprints) | Чекпойнт спрацьовує двічі. Простеж події overlap та покажи, які вузли Blueprint змінити. |
| 04 | Виправити зіткнення в Unity | [unity-physics](skills/unity-physics/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unity/unity-physics) | Швидкий м’яч проходить крізь стіну. Звір колайдери й режими виявлення зіткнень, перш ніж змінювати крок фізики. |
| 05 | Прибрати ривки ігрової камери | [camera-systems](skills/camera-systems/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/camera-systems) | Налаштуй камеру, щоб на повороті було видно дорогу попереду. Порівняй той самий поворот на 30 і 60 кадрах/с. |
| 06 | Протестувати браузерну гру | [web-game-playtest](skills/web-game-playtest/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/web-game-playtest) | Почни раунд, підбери монету й перезапусти гру. Після кожної дії збережи рахунок і скриншот. |

<a id="diagrams"></a>

### Діаграми

`node install.mjs diagrams`

| # | Задача | Скіл | Приклад запиту |
|---|---|---|---|
| 07 | Намалювати схему або діаграму Ґанта | [mermaid-diagrams](skills/mermaid-diagrams/SKILL.md) [↗](https://github.com/softaworks/agent-toolkit/tree/3027f20f3181758385a1bb8c022d4041dfb4de84/skills/mermaid-diagrams) | Зроби з етапів брифу діаграму Ґанта в Mermaid. Познач відсутні дати. |
| 08 | Створити редаговану схему draw.io | [draw-io-diagram-generator](skills/draw-io-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/draw-io-diagram-generator) | Перенеси шлях від сценарію до рендера у файл .drawio. Покажи, куди повертається монтаж після правок. |
| 09 | Намалювати розгалуження в Excalidraw | [excalidraw-diagram-generator](skills/excalidraw-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/excalidraw-diagram-generator) | Зроби редаговану карту квесту у .excalidraw з двома рішеннями і трьома фіналами. |
| 10 | Зібрати дошку в Obsidian Canvas | [json-canvas](skills/json-canvas/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/json-canvas) | Збери розкадрування у .canvas. Зв’яжи шість нотаток про сцени в порядку відтворення. |

<a id="design"></a>

### Дизайн

`node install.mjs design`

[Відкрити чотири приклади із запитами](examples/sierra-pass/README.uk.md)

| # | Задача | Скіл | Приклад запиту |
|---|---|---|---|
| 11 | Зробити дизайн лендингу | [frontend-design](skills/frontend-design/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design) | Зроби сторінку портфоліо навколо одного кадру на всю ширину. Перевір читабельність назви на телефоні. |
| 12 | Підібрати шрифти, кольори й елементи інтерфейсу | [ui-ux-pro-max](skills/ui-ux-pro-max/SKILL.md) [↗](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/336a501bafa5d34c3d91f39b45d35636d410252b/.claude/skills/ui-ux-pro-max) | Порівняй дві палітри та пари шрифтів для відеоредактора. Покажи вибраний і неактивний стани. |
| 13 | Спроєктувати меню й HUD гри | [game-ui-ux](skills/game-ui-ux/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/game-ui-ux) | Розмісти лічильник кіл і спідометр на телефоні, щоб пальці не перекривали показники. |
| 14 | Перевірити сайт у Playwright | [webapp-testing](skills/webapp-testing/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing) | Перевір меню на ширині 390 і 1440 пікселів. Збережи скриншоти й перелік кнопок, які перестали реагувати. |

<a id="blender"></a>

### Blender

`node install.mjs blender`

| # | Задача | Скіл | Приклад запиту |
|---|---|---|---|
| 15 | Перевірити сцену Blender | [blender-core](skills/blender-core/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-core) | Перевір збережену сцену. Вкажи активну камеру, роздільність і діапазон кадрів. Не змінюй файл. |
| 16 | Перевірити композицію кадру в русі | [blender-camera-framing](skills/blender-camera-framing/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-camera-framing) | Знайди перший кадр, де шолом виходить за межі 9:16. Запропонуй корекцію камери. |
| 17 | Перевірити модель перед експортом | [blender-asset-qa](skills/blender-asset-qa/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-asset-qa) | Перевір модель на перевернуті нормалі, втрачені текстури й відірвані деталі. Назви проблемні об’єкти. |
| 18 | Полегшити модель для гри | [blender-game-optimization](skills/blender-game-optimization/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-game-optimization) | Порахуй трикутники й пам’ять текстур. Запропонуй бюджет LOD для мобільної гри й покажи ризики для силуету. |

<a id="notes"></a>

### Obsidian

`node install.mjs notes`

| # | Задача | Скіл | Приклад запиту |
|---|---|---|---|
| 19 | Зв’язати нотатки в Obsidian | [obsidian-markdown](skills/obsidian-markdown/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-markdown) | Зроби з цього плану нотатку Obsidian із посиланнями на вихідні файли та блоком відкритих питань. |
| 20 | Звести проєкти в Obsidian Bases | [obsidian-bases](skills/obsidian-bases/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-bases) | Зроби подання .base для активних проєктів за дедлайном. Залиш видимими нотатки без дат. |

## Перед використанням

- Встановлення працює офлайн. Інсталятор звіряє файли з [catalog.json](catalog.json), копіює їх і перевіряє копії. Сторонні скрипти не запускає, програми не встановлює. Перед використанням переглянь скрипти.
- Глобальне встановлення пропускає однойменні папки в спільному каталозі, Codex, Antigravity й типовому плагіні Obsidian. Якщо скіл є лише в одному застосунку, у другому він може бути відсутнім. Режим для проєкту перевіряє лише його папку. Наявні папки залишаються без змін.
- Для тестів браузерних ігор потрібні Node.js та Playwright, для перевірки сайтів — Python і Playwright. Пошук UI/UX Pro Max використовує Python. Для роботи з конкретним рушієм потрібен сам рушій.
- Інструменти Blender розраховані на Blender 5.2 LTS або 5.3. Для фонового запуску потрібен Python 3.9+. Спеціалізовані скіли Blender додають blender-core, оптимізація також додає перевірку моделі. Оригінальні інструкції іноді згадують додаткові скіли поза цією добіркою.
- Команда `node --test test/install.test.mjs` перевіряє встановлення та цілісність файлів. Якість результату залежить від агента й проєкту.

## Що ще подивитися

Ці проєкти не входять до встановлення.

- [HyperFrames](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) · Відео й анімація на HTML. Перед запуском ознайомся з приміткою про надсилання даних використання.
- [Remotion](https://github.com/remotion-dev/skills) · Робота з відео в React.
- [Impeccable](https://github.com/pbakaus/impeccable) · Аналіз і доопрацювання інтерфейсів.

Добірку зібрав [KraVa1499](https://github.com/KraVa1499). Авторство скілів належить їхнім розробникам. [Джерела й ліцензії](SOURCES.md).
