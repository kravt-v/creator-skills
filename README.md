# Creator Skills

[Українською](README.uk.md) · [Русский](README.ru.md) · [Download ZIP](https://github.com/KraVa1499/creator-skills/archive/refs/heads/main.zip) · [Sources & licenses](SOURCES.md)

**20 skills for Codex and Antigravity** from 7 public repositories. Pick a task, read the skill and try the example beside it.

[Games · 6](#games)　/　[Diagrams · 4](#diagrams)　/　[Design · 4](#design)　/　[Blender · 4](#blender)　/　[Obsidian · 2](#notes)

## Choose a design skill by example

One rally stage, four different tasks. Pick a preview for its prompt, source and install command.

| **11 · Landing page** · [frontend-design](examples/sierra-pass/README.md#frontend-design) | **12 · Type and palette** · [ui-ux-pro-max](examples/sierra-pass/README.md#ui-ux-pro-max) |
|:---|:---|
| [![Landing page](examples/sierra-pass/shots/11-landing.jpg)](examples/sierra-pass/README.md#frontend-design) | [![Type and palette](examples/sierra-pass/shots/12-style.jpg)](examples/sierra-pass/README.md#ui-ux-pro-max) |
| **13 · Racing HUD** · [game-ui-ux](examples/sierra-pass/README.md#game-ui-ux) | **14 · Mobile menu test** · [webapp-testing](examples/sierra-pass/README.md#webapp-testing) |
| [![Racing HUD](examples/sierra-pass/shots/13-hud.jpg)](examples/sierra-pass/README.md#game-ui-ux) | [![Mobile menu test](examples/sierra-pass/shots/14-test.jpg)](examples/sierra-pass/README.md#webapp-testing) |

<details>
<summary>Ask your agent to pick one</summary>

> I need a landing page for a racing event. Review the design skills at https://github.com/KraVa1499/creator-skills and choose the best fit. Check what is installed, then install only the chosen skill in this project if missing. Keep existing files. Tell me the skill name and verify the installation.

</details>

## Install

With [Node.js 22+](https://nodejs.org/) installed, download and extract the ZIP. On Windows, double-click **Install-All.cmd** to add the full set.

For a smaller set, open a terminal in the extracted folder. Run just the line you need.

| Action | Command |
|---|---|
| Preview without writing | `node install.mjs --all --dry-run` |
| Install all 20 | `node install.mjs --all` |
| Pick two groups | `node install.mjs games diagrams` |
| Install a single skill | `node install.mjs camera-systems` |
| Only in an existing project | `node install.mjs design --project "../my-project"` |
| Check files and licenses | `node install.mjs --check` |

Both [Codex](https://developers.openai.com/codex/skills/) and [Antigravity](https://antigravity.google/docs/customization-discovery/) read `~/.agents/skills`. Other agents that scan this folder can also see these skills. Use `--project` to install in a project's own `.agents/skills` folder. Start a new session and mention the skill by name.

**Try it** · Use camera-systems to find why the chase camera jumps when I exit a turn. Show me the smallest change I can test.

## Choose by task

A skill is a folder of instructions, sometimes with scripts and examples. Click its name to read the copy included here. The arrow opens the exact upstream version.

<a id="games"></a>

### Games

`node install.mjs games`

| # | Task | Skill | Example prompt |
|---|---|---|---|
| 01 | Start a 2D game in Phaser | [phaser-core](skills/phaser-core/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/phaser-core) | Build a scene with a player and a finish line. Restart it twice and check for duplicate input events. |
| 02 | Set up a 3D scene in Three.js | [threejs-scene-setup](skills/threejs-scene-setup/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/threejs-scene-setup) | Set up a track, a perspective camera and a resize handler. Keep the track visible on portrait screens. |
| 03 | Debug a UE5 Blueprint | [unreal-blueprints](skills/unreal-blueprints/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unreal/unreal-blueprints) | The checkpoint fires twice. Trace the overlap events and show which Blueprint nodes to change. |
| 04 | Fix Unity collisions | [unity-physics](skills/unity-physics/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/unity/unity-physics) | A fast ball passes through a wall. Compare the collider setup and collision detection modes before changing the timestep. |
| 05 | Smooth a chase camera | [camera-systems](skills/camera-systems/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/camera-systems) | Tune the chase camera so it looks ahead in turns. Check the same corner at 30 and 60 fps. |
| 06 | Test a browser game | [web-game-playtest](skills/web-game-playtest/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/web-engines/web-game-playtest) | Start a round, collect one coin and restart. Record the score and a screenshot after each action. |

<a id="diagrams"></a>

### Diagrams

`node install.mjs diagrams`

| # | Task | Skill | Example prompt |
|---|---|---|---|
| 07 | Draw a flow or Gantt chart | [mermaid-diagrams](skills/mermaid-diagrams/SKILL.md) [↗](https://github.com/softaworks/agent-toolkit/tree/3027f20f3181758385a1bb8c022d4041dfb4de84/skills/mermaid-diagrams) | Turn the milestones in this brief into a Mermaid Gantt chart. Flag missing dates. |
| 08 | Create an editable draw.io file | [draw-io-diagram-generator](skills/draw-io-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/draw-io-diagram-generator) | Map the path from script to final render in a .drawio file. Show where a revision sends the edit back. |
| 09 | Sketch a branching idea | [excalidraw-diagram-generator](skills/excalidraw-diagram-generator/SKILL.md) [↗](https://github.com/github/awesome-copilot/tree/72b50b3a8e3730d0d4f715cb8202740894414f74/skills/excalidraw-diagram-generator) | Make an editable .excalidraw map of a quest with two decisions and three endings. |
| 10 | Build an Obsidian Canvas | [json-canvas](skills/json-canvas/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/json-canvas) | Create a .canvas storyboard linking these six scene notes in playback order. |

<a id="design"></a>

### Design

`node install.mjs design`

[See the four design examples and prompts](examples/sierra-pass/README.md)

| # | Task | Skill | Example prompt |
|---|---|---|---|
| 11 | Design a landing page | [frontend-design](skills/frontend-design/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design) | Build a portfolio page around one full-width still. Keep the project title readable on mobile. |
| 12 | Choose type, colors and UI patterns | [ui-ux-pro-max](skills/ui-ux-pro-max/SKILL.md) [↗](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/336a501bafa5d34c3d91f39b45d35636d410252b/.claude/skills/ui-ux-pro-max) | Compare two palettes and type pairings for a video editor. Show selected and disabled states. |
| 13 | Lay out menus and HUDs | [game-ui-ux](skills/game-ui-ux/SKILL.md) [↗](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/07bce98d05ba2a91b191a1e5fc543d9ea53dc6d1/skills/disciplines/game-ui-ux) | Lay out a lap counter and a speedometer for a phone. Keep both clear of the touch controls. |
| 14 | Test a web interface in Playwright | [webapp-testing](skills/webapp-testing/SKILL.md) [↗](https://github.com/anthropics/skills/tree/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing) | Test the menu at 390 and 1440 pixels. Save screenshots and list any controls that stop responding. |

<a id="blender"></a>

### Blender

`node install.mjs blender`

| # | Task | Skill | Example prompt |
|---|---|---|---|
| 15 | Inspect a Blender scene | [blender-core](skills/blender-core/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-core) | Inspect the saved scene and report the active camera, resolution and frame range. Leave the file unchanged. |
| 16 | Check framing across a shot | [blender-camera-framing](skills/blender-camera-framing/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-camera-framing) | Find the first frame where the helmet leaves the 9:16 crop. Suggest a camera adjustment. |
| 17 | Check a mesh before export | [blender-asset-qa](skills/blender-asset-qa/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-asset-qa) | Check this prop for flipped normals, missing textures and floating parts. Report the affected objects. |
| 18 | Optimize a game asset | [blender-game-optimization](skills/blender-game-optimization/SKILL.md) [↗](https://github.com/EL4CTEO/blender-skills/tree/d26a1324ab74b5e1b952b1f7d5e776231d3aae8e/skills/blender-game-optimization) | Measure triangles and texture memory for this prop. Propose a mobile LOD budget and flag silhouette risks. |

<a id="notes"></a>

### Obsidian

`node install.mjs notes`

| # | Task | Skill | Example prompt |
|---|---|---|---|
| 19 | Link project notes | [obsidian-markdown](skills/obsidian-markdown/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-markdown) | Turn this outline into an Obsidian project note with links to the source files and a callout for open questions. |
| 20 | Track projects in Obsidian Bases | [obsidian-bases](skills/obsidian-bases/SKILL.md) [↗](https://github.com/obsidianmd/obsidian-skills/tree/43d0e1faa2c671b07264cfd5e2406d6f5745eba5/plugins/obsidian/skills/obsidian-bases) | Build a .base view of active projects sorted by deadline. Keep notes with missing dates visible. |

## Before you run a skill

- Installation works offline. The installer checks the files against [catalog.json](catalog.json), copies them and checks the copies. It does not run third-party scripts or install runtimes. Review scripts before using them.
- Global installation skips matching folders in the shared path, Codex skills, Antigravity skills and the standard Obsidian plugin. A skill already present in one app may still be missing from the other. The project option checks the project folder only. Existing folders are never merged or replaced.
- For web game playtests use Node.js and Playwright. Web app tests use Python and Playwright. UI/UX Pro Max uses Python for local search. You still need the game engine for engine-specific work.
- Blender tools target Blender 5.2 LTS or 5.3 with Python 3.9+ for the headless runner. Blender specialists include blender-core automatically. Optimization also brings in asset QA. Some upstream guides mention optional skills outside this selection.
- Run `node --test test/install.test.mjs` to test the installer locally. These tests cover installation and file integrity. Output quality depends on the agent and project.

## More tools to explore

These projects are separate from the installer.

- [HyperFrames](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) · HTML video and motion graphics. Read the usage reporting note before running the skill.
- [Remotion](https://github.com/remotion-dev/skills) · Video in React.
- [Impeccable](https://github.com/pbakaus/impeccable) · Interface critique and polish.

Curated by [KraVa1499](https://github.com/KraVa1499). Each skill belongs to its original authors. See [credits and licenses](SOURCES.md).
