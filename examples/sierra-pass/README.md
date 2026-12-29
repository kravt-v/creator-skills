# Sierra Pass · Design examples

[← Creator Skills](../../README.md) · [Українською](README.uk.md) · [Русский](README.ru.md)

A fictional rally stage seen through four different tasks. The images below are Chromium screenshots of the included HTML and CSS. The two backgrounds were generated with ImageGen. The racing overlay uses sample values. There is no playable game or live telemetry.

Download and extract the [repository ZIP](https://github.com/KraVa1499/creator-skills/archive/refs/heads/main.zip). Open [index.html](index.html) locally to explore the layout, type study and driver view. Run the install commands from the **repository root** with Node.js 22+. Each command installs one skill.

[Landing page](#frontend-design) · [Type and palette](#ui-ux-pro-max) · [Racing HUD](#game-ui-ux) · [Mobile menu test](#webapp-testing)

<a id="frontend-design"></a>

## 11 · Landing page

[Skill · frontend-design](../../skills/frontend-design/SKILL.md) · [Source · index.html](index.html)

![Landing page](shots/11-landing.jpg)

The layout keeps the car on the right and the headline on the left. On a phone the title sits above the image.

```sh
node install.mjs frontend-design
```

**Try this prompt**

Use frontend-design to build a responsive cover for a fictional rally magazine. Use pass.webp, a two-line Sierra Pass headline, a short intro and a route profile. Keep the car visible on mobile.

<a id="ui-ux-pro-max"></a>

## 12 · Type and palette

[Skill · ui-ux-pro-max](../../skills/ui-ux-pro-max/SKILL.md) · [Source · style.html](style.html)

![Type and palette](shots/12-style.jpg)

The skill search for “sports racing condensed” suggested Barlow Condensed and Barlow. The five colors were selected to echo the gravel, hazy ridges and paintwork.

```sh
node install.mjs ui-ux-pro-max
```

**Try this prompt**

Use ui-ux-pro-max to pick a condensed sports headline and a readable body font. Make a specimen with five labeled colors and hex values drawn from the rally scene.

<a id="game-ui-ux"></a>

## 13 · Racing HUD

[Skill · game-ui-ux](../../skills/game-ui-ux/SKILL.md) · [Source · hud.html](hud.html)

![Racing HUD](shots/13-hud.jpg)

The road stays visible between the route and speed indicators. The timer, next turn and position sit along the top.

```sh
node install.mjs game-ui-ux
```

**Try this prompt**

Use game-ui-ux to lay out a rally HUD over chase.webp. Show a turn in 80 metres, a route, speed and gear. Keep the road clear at desktop and phone sizes.

<a id="webapp-testing"></a>

## 14 · Mobile menu test

[Skill · webapp-testing](../../skills/webapp-testing/SKILL.md) · [Source · capture.cjs](capture.cjs) · [review.html](review.html)

![Mobile menu test](shots/14-test.jpg)

Playwright tested menu state, Escape and focus return on narrow screens. It also checked both links, return navigation and horizontal overflow at all six sizes.

```sh
node install.mjs webapp-testing
```

**Try this prompt**

Use webapp-testing to test the journal navigation in Chromium. Open the menu on mobile, press Escape, verify focus returns and follow both links. Capture the menu open and closed at 390 × 844.

## Reproduce the screenshots

With Playwright for Node.js and its Chromium browser available, run the following from the repository root. This refreshes the images in the example’s shots folder.

```sh
node examples/sierra-pass/capture.cjs
```

320 × 640 · 390 × 844 · 768 × 1024 · 1280 × 720 · 1440 × 810 · 2560 × 1080

[Image prompts and font credits](ASSETS.md)
