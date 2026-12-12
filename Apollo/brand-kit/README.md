# Apollo · Motion design assets

The English edition includes 24 original design elements, a green activation series, a blue anatomy series, detailed full-body holograms, and four 1080 × 1920 scene compositions. Each chart uses illustrative data.
The visual system combines Apollo yellow (#FFD329) with mint (#8CF4C4) for voice, recovery and scan accents.

- **frames/** contains the four compositions as PNG and SVG.
- **svg/** contains individually editable vector elements. Paste SVG markup inline into a React/Remotion component to animate the named groups.
- **png/** contains the individual assets with transparent canvases. Most cards export at 960 × 600.
- **holograms/** contains transparent PNGs of the full-body holograms and scan looks.
- **demo-data.json** contains the example values shown in the charts and key cards.

| Scene | Visual progression | Motion | Optional sound |
| --- | --- | --- | --- |
| Performance | Body scan → muscle highlights → Push A → readiness and load | Reveal the scan vertically, pulse the muscle zones, fill the completed segments and draw the load chart | Low sweep, dry clicks, soft confirmation tick |
| Nutrition | “I had chicken and rice.” → meal logged → calories and macros update | Animate the waveform during speech, pop in the meal card, count 552 to 1,032 kcal, fill the progress bars | Mic click, short confirmation tone, soft ticks |

For animation, the SVG IDs include `chart-trace`, `point-1` through `point-7`, `bar-1` through `bar-7`, `calorie-progress`, `macro-1` through `macro-3`, `gauge-progress`, `timer-arc`, `exercise-1` through `exercise-14`, `waveform`, `meal-count`, and `muscle-highlights`. When mounting several copies inline, scope IDs to each component so gradients and selectors resolve correctly.

The meal demo uses an illustrative estimate of 480 kcal. It takes the illustrated day from 552 to 1,032 kcal against a 2,100 kcal target. The 93 g protein, 111 g carbohydrate and 24 g fat totals also sum to 1,032 kcal at 4/4/9 kcal per gram. Replace the demo values with approved product-demo data if needed for publication. For a photo-to-hologram shot, put an approved full-body cutout in the same position as the front muscle hologram and use the separate rings and scan-line assets over it.

The green activation and blue anatomy assets are original Apollo designs inspired by the mood and chart types of the supplied references. Scan measurements and scores are illustrative values for the video. Embedded anatomy details remain grouped in their SVG layouts.

The expanded edition adds six illuminated green charts, seven dark monitor graphics and seven nutrition charts. Signals, readings and targets are illustrative. The new SVGs include named groups for key traces, gauges, bars, and milestones.
