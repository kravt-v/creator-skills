# Sierra Pass artwork

The images are original AI-generated backgrounds for a fictional rally. The car, event, stage times and magazine are illustrative. No sponsor or real event supplied these images. The lettering, map, instruments and menu in the previews are built in HTML, CSS and SVG. Playwright captured the screens with Chromium. The menu comparison uses two actual mobile screenshots.

## ImageGen prompts

### [Cover background](pass.webp)

Create an original photoreal editorial motorsport photograph, landscape 16:9 horizontal, full bleed. A sun-faded vintage bright vermilion red boxy 1980s rally coupe with a white angular livery stripe, minimal white circle door number 17 and a roof scoop, four round auxiliary lights, no trademarks or sponsor text, no legible badges. Front three-quarter side view at wheel height in the RIGHT half of the frame, nose pointing left, entire car including wheels in frame, car spans about 46% of total image width. Car is drifting around a gravel hairpin on a rugged Mediterranean mountain pass. A tall bank of copper dust catches the light behind it, individual stones kicking up, warm late afternoon sunlight and long shadows, motion-blurred gravel foreground, layers of petrol-blue mountain silhouettes receding into a pale apricot sky. The left 42% of the photograph should be dark and uncluttered with shadowy atmospheric blue mountain gradients, suitable for a later type overlay. Crisp body in focus. A mid-century travel poster color sensibility with authentic 35mm film grain and halation, rich blacks. Premium rally magazine double spread. No text overlay, no UI, no lettering or watermarks, no borders or collage.

### [Driving background](chase.webp)

An original photorealistic widescreen chase-camera view from a contemporary rally driving simulation set on a dramatic Mediterranean high mountain pass, landscape 16:9. The camera is BEHIND one single boxy 1980s vintage vermilion red rally coupe with a white angular livery stripe, small white racing number 17, black rear spoiler, rectangular tail lights, chunky rally tires. Unbranded. Entire car seen from the rear in the lower centre, occupies just 24% of the frame width, car is about 70% down the image. No other cars. A sweeping right-hand bend on a pale gravel road ahead leading towards jagged chalk cliffs on the right, dark blue mountain ridges fading on the left, Mediterranean pines, warm dusty orange sunset light glancing off the roof, airborne dust and flecks of grit. Long diagonal shadows across the gravel, visible tire tracks. Convincing speed with radial blur only at the edges, accurate perspective. Immersive and cinematic, deep natural teal shadows, warm cream highlights. Leave corners visually simple and dark enough to add a game HUD later. No dashboard, no driver, no overlay, no type, no HUD, no logos or watermark.

## Typography

[Barlow](https://github.com/google/fonts/tree/main/ofl/barlow) and [Barlow Condensed](https://github.com/google/fonts/tree/main/ofl/barlowcondensed) by the Barlow Project Authors. Fonts are included unchanged under the [SIL Open Font License 1.1](fonts/OFL.txt).

## Recreate the type search

From the repository root with Python 3 installed, run

```sh
python skills/ui-ux-pro-max/scripts/search.py "sports racing condensed" --domain typography -n 2
```
