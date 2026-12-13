# Attracting Creators: marketing assets (React / Remotion, transparent background)

The animated Prompted elements of the three reels that recruit **creators to sell their AI workflow on Prompted** ("Comment CREATOR and we'll send you the link"). Rebuilt as live components with **no slide background**, so any of them can be dropped into a new video on top of any background. The reels are 1080x1920, 30 fps, dark smoke background, Prompty at the bottom.

| Reel | Angle | Elements |
|---|---|---|
| "Sell what you already use" | You already use an AI workflow every day; we build the installer and the sales page and sell it for you | `ac-01` to `ac-05` |
| "Creator marketplace" | A marketplace whose only job is selling your AI workflow | `ac-06` to `ac-10` |
| "Three questions" | Three questions tell you if your workflow is worth selling | `ac-11` to `ac-15` |
| Reusable parts | Workflow canvases, the "You should DM us" card, a payment notification, the comment stack, money rain | `ac-16` to `ac-23` |

Look: Prompted Blue `#3D5AFE` with its tints (`#7C93FF`, `#8FA1FF`), white and cool greys on near-black surfaces with hairline borders, mono eyebrow labels and tabular numerals. Workflow canvases are drawn in the style of a node editor (trigger, AI Agent with model, memory and tool sub-nodes on dashed links, branches, node chains) with no third-party logos. Money elements (payment notifications, earnings, banknotes) are green on purpose; the heart on the Instagram-style comments is red because it copies the real Instagram heart.

## What is here
| Folder | Contents |
|---|---|
| `webm/` | One transparent animation per element (VP9 with alpha, 30 fps). Drop on a video track above any background in Premiere, DaVinci Resolve, Final Cut (import as WebM, or convert to ProRes 4444) or in Remotion with `<OffthreadVideo transparent>`. |
| `png/` | One transparent still per element at its finished state. |
| `source/` | The code that makes them: `ElementComps.tsx` (one transparent composition per element), `Lux.tsx` (premium kit: panels, tiles, pills, icons, comments, the DM card), `Flow.tsx` (workflow canvas kit), `Money.tsx` (payment notifications, earnings, money rain), `ScenesA/B/C/Flow.tsx` (the scenes), `Elements.tsx` (shared helpers: easing, `Fit`), project files and the SVG symbol. |
| `videos/` | The three finished reels (light copies for sharing, about 5 MB each). |
| `covers/` | The three reel covers (1080x1920). |

## The elements
Every file is the element on a transparent canvas with a 60 px glow margin on each side. Scenes are drawn on an 880x650 stage (1000x770 with margins); the comment stack on 900x700 (1020x820); the money rain layers are full frame 1080x1920 with no margin.

### Reel 1: "Sell what you already use" (`ac-01` to `ac-05`)
| File | What it shows |
|---|---|
| `ac-01-workflow-becomes-a-product` | An agent workflow (form trigger, AI Agent with model / memory / research / docs, "Is a fit?" branch to Listed and Reviewed) gets a dashed "Your workflow" frame, then a "Packaged as a product, on Prompted, live" panel |
| `ac-02-we-build-the-installer` | A terminal builds the installer, then the sales page, then the "we sell it for you" line |
| `ac-03-checkout-refunds-support` | Checkout, Refunds, Support rows tick off one by one |
| `ac-04-payment-notifications-and-earnings` | Three payment notifications ("You received a payment of $24.00 / $38.00 / $46.00") and an earnings card counting up to a total with a rising green curve |
| `ac-05-you-keep-doing-what-youre-good-at` | Ideas, Filming, Your voice chips, "We handle the rest", and the Installer / Sales page / Selling / Support checklist |

### Reel 2: "Creator marketplace" (`ac-06` to `ac-10`)
| File | What it shows |
|---|---|
| `ac-06-creator-building-with-ai-dm-us` | A workflow canvas (trigger, AI Agent, model / memory / research / docs, output node) above the centred "You should DM us" card |
| `ac-07-marketplace-listings` | A search bar and a grid of workflow listings; yours rises and is marked "Yours" |
| `ac-08-tell-us-what-it-does` | A text box where "what it does" is typed out |
| `ac-09-team-tests-packages-builds` | Tested, Packaged, Installer built, Sales page built tick off on a vertical chain |
| `ac-10-earnings-dashboard` | An earnings dashboard: 1M selected, "This month" counting up, a rising green curve, "New sale" activity rows |

### Reel 3: "Three questions" (`ac-11` to `ac-15`)
| File | What it shows |
|---|---|
| `ac-11-three-questions` | The three questions appear one by one |
| `ac-12-used-every-week` | "Your workflow, in use": a Mon to Sun row of day chips ticking, then "Used every week" |
| `ac-13-saves-hours-or-does-what-you-couldnt` | An hour ruler with a "Before" bar counting to 4h 20m and a workflow bar collapsing to 12m ("4h 08m saved"), then a lock opening with a burst: "Does what you couldn't", three capability chips unlock |
| `ac-14-show-it-working-start-to-finish` | An eight-node workflow chain runs node by node with a progress bar and "Works, start to finish" |
| `ac-15-three-yeses-dm-us-earnings` | Three YES ticks, the "You should DM us" card, then "Our team will sell it for you" with an earnings count and three green "New sale" rows |

### Reusable parts (`ac-16` to `ac-23`)
| File | What it shows |
|---|---|
| `ac-16-workflow-canvas-agent-with-branches` | The branching agent workflow on its own, with the dashed "Your workflow" frame |
| `ac-17-workflow-canvas-agent-with-tools` | The symmetric agent canvas: trigger, AI Agent, output node and four sub-nodes on dashed links |
| `ac-18-workflow-canvas-eight-node-chain` | An eight-node chain that wraps across two rows; nodes light up one by one |
| `ac-19-you-should-dm-us-card` | The "You should DM us" card: logo with pulse rings and a flying paper-plane badge, words rise in, a light sweep |
| `ac-20-payment-notification` | One payment notification "You received a payment of $24.00" |
| `ac-21-people-comment-creator` | Four people comment CREATOR (Instagram-style cards), then the blue "Here is your link" message |
| `ac-22-money-rain-falling` | Green banknotes and dollar signs tumbling from the top, full frame |
| `ac-23-money-rain-edges` | A few large blurred banknotes at the left and right margins, full frame, to sit in front of content |

## Re-render or edit
```bash
cd source && npm install            # Remotion 4.0.x, React 18, @remotion/google-fonts
# one element as a transparent WebM
npx remotion render src/index.ts ac-06-creator-building-with-ai-dm-us out/ac-06.webm --codec=vp9 --pixel-format=yuva420p --image-format=png
# one element as a transparent PNG at its last frame
npx remotion still src/index.ts ac-06-creator-building-with-ai-dm-us out/ac-06.png --frame=179 --image-format=png
```
Every component takes `t` (seconds since it appeared) and is drawn at its native size, so it can be sped up or slowed down by scaling `t` (the reels play them 1.0x to 1.9x). `Fit` in `Elements.tsx` places a component at any scale on a 1080x1920 frame.

## Notes
- Names, usernames, sale amounts ($20 to $50 each) and totals (EUR 1,700 / 2,500 / 4,100) are illustrative; scenes with totals carry a small "EXAMPLE" tag. Change them in `Money.tsx`, `ScenesA/B/C.tsx` and `Lux.tsx`.
- No prices, plan names or competitor names appear in any element on purpose.
- The PNGs of the two money-rain layers are captured mid-fall (the animation clears the frame by its last second); every other PNG is the finished state.
- The reels' voice, Prompty cut-out clip and music are not included (they are separate assets).
