# Element quality and originality

## What "luxury" means in practice
The client said the icons "look like I paid $1 million for the whole video". What they have in common:
- **Layered depth.** Each object is several SVG/CSS layers: a dark base, a bezel or frame with a metallic gradient (light top-left to dark bottom-right), a glass face with a radial highlight, a crescent reflection, a soft drop shadow underneath, and a glow when it is "active".
- **Story in the object.** Objects do something: a clock ticks (second hand jumps in steps while the other hands accelerate) and then turns into a checkmark (time lost becomes time saved); bulbs light up one after another; a slider is dragged and ends in "Published".
- **Restraint.** One hero object per scene, centred, with room around it. A single accent colour on a near-black ground. Small details (a tick mark, a ring pulse, a light sweep) instead of many objects.
- **Real context.** UI that copies how the real thing looks (ChatGPT/Claude-style chat: slim header, right-aligned user bubble, assistant avatar, typing dots, streamed text, result cards one below the other, composer bar at the bottom, auto-scroll as content arrives).
- **Never flat outline icons on their own.** A plain thin-line bulb was rejected as boring; the glass 3D bulb was approved.

## Recipes that worked (see `examples/workflow-film/film2_build.py` and `film2_extra.css`)
- **3D clock:** SVG, bezel `linearGradient` (white, light grey, mid grey, dark), inner bezel reversed, face `radialGradient` offset to the top-left, crescent highlight path, 12 ticks, hour/minute/second hands with metallic gradient, centre cap, `drop-shadow`. CSS `perspective rotateX/rotateY` tilt that flattens when it turns into the check. The check is a stroke with `stroke-dasharray` drawn on; ring pulse expands afterwards.
- **Glass bulb:** SVG with a radial glass gradient (white to warm yellow to amber when lit, dark navy when off), a filament path, a blurred glow circle behind, three ridged metal base rectangles with a horizontal metallic gradient, a CSS variable `--l` (0 to 1) driving the lit overlay opacity and the outer `drop-shadow`, so bulbs can light in sequence.
- **Agent/step cards:** dark rounded card, a pill chip (coloured check circle + name) and the real asset on the right; stacked with a scroll that accelerates (ease-in), newest card pops from a point (scale .45 to 1, blur to sharp).
- **Slide-to-publish:** pill track, round handle with arrow, lime fill following the handle, label switching to "Published", handle icon swapping to a tick.
- **Tap dot** (white translucent circle with a soft ring) instead of a mouse-arrow cursor.
- **Comparison card pair with a big VS badge** (ring + black centre) popping between them; vertical in the Reel.
- **Highlighter:** per-character background bar behind the key phrase, text switching to near-black on lime (white-on-lime is unreadable). If the client wants the line bigger, set that phrase on its own line, about 20% larger.
- **Typing scene:** command-line style (monospace, lime ">" prompt, block cursor, thin underline drawing across).
- **Relay loader:** six round badges in the agents' own colours lighting one after another with a progress line, instead of a "Working..." text shimmer.
- **Logo wrap-up:** coloured dots spiral into the symbol, the symbol pops with overshoot, ring pulse, a light sweep, a slow breathing hold. Symbol only; no wordmark or URL when the client says so.

## Already used (do not reuse in a new film)
Film 1 (Prompted, black + blue, from the Linear reference): round blue send button with a halo and 360-degree arrow turn, a mouse-arrow cursor, outlined "Approve" button turning blue with a tick, "Working..." gradient shimmer text, thin white giant caret typing, rounded prompt box with a + icon and workflow chip, blue glow rising from the bottom edge, giant blurred ghost word behind a hero word, tilted 3D tab stack, number counter 12 hrs to 10 min with two bars, symbol + wordmark + URL lockup with faint arcs, two-line gradient tagline.
Film 2 (the creator, navy + lime): 3D clock to check, wavy underline on a key word, glass bulbs, six agent cards with real assets, pipeline screen, centred scrolling agent list with fixed selection bar, command-line typing, pill message bar with Run button, rounded-square Run button with ripple rings and tap dot, six-badge relay, AI-chat results, slide-to-publish, 1 vs 5 comparison with VS badge, split tagline with vertical lime line, symbol-only wrap-up with orbiting colour dots.
Add each new film's signature elements to this list when it ships.

## Choosing a new direction
Change at least: palette (not black + blue, not navy + lime), type personality (geometric sans, serif display, mono), signature object family (for example paper and tape, glass cards, liquid metal, isometric blocks, neon line art, light mode with soft shadows), motion personality (snappy elastic, slow cinematic, glitchy), and the loader, cursor, button and logo-outro designs. Keep: layered depth, a story in each object, one short sentence per screen, the sound recipe.

## Palette rules
- Dark base like #07080F or a deliberate light base; one accent plus white; agent/status colours only when the product itself uses them.
- Text on an accent fill must be near-black or white, whichever has contrast. Check it in a frame, not in your head.
- Keep the client's logo colours exact (the Prompted symbol stays blue even in a lime film).

## Background coherence (client rule, film 3)
The background of every scene must belong to the same family as the rest of the film (same hue, same texture), or make a deliberate contrast with it. Angular grey "shards" on black were rejected as cheap and off-brand. What worked for Prompted: deep blue-black with a Prompted-blue radial glow, a fine technical grid, grid nodes that pulse and tiny rising light points, drawn on a canvas as a function of time. The bright promise screen reused the same grid in blue so the cut stays inside one system. Keep headline-to-element gaps tight (a bar or card sits just under its headline).

## Film 3 (Prompted, chrome and ice, Option B) already used
Chrome-gradient headline text with ice-cyan accent words, glass chat bar that types and deletes with stacked ghost plates and a "Try n" chip, ice liquid wipe into a chrome-bezel symbol tile, single-word smooth-scroll roller between two chrome hairlines with progress bars, lock-on reticle (four brackets) and chrome pill Run button, segmented ring loader, Prompted chat with ticked result card, light-mode promise screen with a blue marker highlight on the key phrase, blue grid canvas background.

## Vertical centring (client rule, repeated complaints)
Every scene's content group must be centred in the middle of the frame, top to bottom, in both formats. A frame with the headline near the top and an empty lower half was rejected twice (Reel hook/pain scene and Reel promise scene). Use the flex-column group pattern (`.gc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}`), keep the bar or card directly under its headline with a small gap, and run `scripts/check_center.mjs` on both sizes. For scenes whose content grows (card turning into a chat), move the headline and the group together so the centre stays at 50%.

## Palette override for Prompted (supersedes "change the palette each film")
For Prompted the palette never changes: Paper, White, Ink and the Prompted blue (see `brand-and-quality-bar.md`). Create originality through layout, the UI objects shown, typography scale, motion personality and sound. The clay, aubergine-glass and signal-orange-hardware style options shown on 2026-11-28 were rejected as cheap; do not reuse them.

## Highlighting key words and phrases (client habit, shown in storyboard comments)
The client often comments "X needs to be highlighted". Do it proactively: in each headline, pick the one phrase that carries the meaning (the pain, the product name, the promise) and highlight it. For Prompted: a Prompted-blue (#3D5AFE to #5d76ff) marker bar sweeps in from the left behind the phrase after the line has resolved (0.55 s, ease-out), and the phrase turns white as the bar passes. Reserve the bar's padding in the layout from the start so nothing shifts, give the lines enough line-height (about 1.22) so the bar does not touch the line above, and keep it to one highlight per screen. Examples that were requested: "not fix scripts all weekend", "One package", "Ship outcomes in minutes". Implementation: `.mk` span with `background-size` animated from 0% to 100% (see `film-paper-ink/template.html`, function `mark`).

## Word spacing around highlights (client rule)
Highlight spans use equal padding and negative margin (`padding:.08em .15em .2em; margin:-.08em -.15em -.2em`) so the text keeps exactly one normal space between words, and the blue bar just reaches into the neighbouring spaces without touching letters. A first attempt with .34em padding left double spaces ("setups,  tested"); a second with matching .34em negative margin made the bar cover letters. .15em is the working value. Do not add manual spaces or `&nbsp;` around highlights.
