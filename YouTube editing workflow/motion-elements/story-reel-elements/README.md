# Story reel elements (React / Remotion, transparent background)

The animated elements of the **YouTube Video Editing Workflow** story reel, rebuilt as live components with **no slide background**, so any of them can be dropped into a new video on top of any background. Built for the reel "Someone built a workflow that plans and edits all your YouTube videos" (1080x1920, 30 fps, dark smoke background, Prompty at the bottom).

Look: dark glass panels (`#11121f` to `#0b0c16`, hairline border `rgba(160,175,255,.16)`, blue glow), blue-violet icon tiles (`#6f86ff` to `#3D5AFE`), mono small-caps labels, white Inter headlines, red/coral only for the "problem" week card, green only for "Ready to run".

## What is here
| Folder | Contents |
|---|---|
| `webm/` | One transparent animation per element (VP9 with alpha, 30 fps). Drop on a video track above any background in Premiere, DaVinci Resolve, Final Cut (import as WebM, or convert to ProRes 4444) or in Remotion with `<OffthreadVideo transparent>`. |
| `png/` | One transparent still per element at its finished state. |
| `source/` | The code that makes them: `Elements.tsx` (all components), `ElementComps.tsx` (one transparent composition per element), `Scenes.tsx` and `Reel.tsx` (how the reel uses them), `words.json` (word times of the voice), project files, the smoke background and the SVG symbol. |

## The elements
| File | What it shows | Native size (+60 px glow margin each side) | Length |
|---|---|---|---|
| `el-01-channel-growth` | "Your channel" card: subscribers count 40 to 12.4K, growth curve takes off, chips (+1 subscriber, +128 views, New like, +1.2K, New video live, +4.8K) | 880x760 | 5.2 s |
| `el-02-your-week` | "YOUR WEEK" calendar fills up (WORK, MEETINGS, FAMILY, ERRANDS), "0 h for your channel", pills Deadline tomorrow, 12 unread, 47 tasks pending | 860x510 | 3.8 s |
| `el-03-meet-the-workflow-pill` | "Meet the YouTube Video Editing Workflow" pill with spinning sparkles and a confetti burst | 860x170 | 2.5 s |
| `el-04-video-editor-timeline` | Editor window: raw take, scissor cuts, "...um" gaps removed, waveform tightens, b-roll tiles pop in, playhead sweeps, "Final cut" | 880x560 | 5.4 s |
| `el-05-you-film-workflow-handles-the-rest` | STEP 1 "You film" card + STEP 2 "The workflow handles the rest" with progress bar and four ticked chips | 866x730 | 4.0 s |
| `el-06-agent-list` | Five light cards (Idea Scout, Title & Thumbnail, Raw Cut, Motion Graphics, Brand Kit) with mini animations and ticks | 782x812 | 4.2 s |
| `el-07-nine-agents-grid` | Nine agent tiles 01 to 09 joined by lines that draw in a snake path | 810x760 | 5.2 s |
| `el-08-setup-hub-ready-to-run` | Prompted symbol hub with nine numbered nodes, pills Automated / Well-tested / Built by experts, green "Ready to run" button with cursor | 800x940 | 5.2 s |
| `el-09-several-people-comment` | Four people commenting YOUTUBE (Instagram-style cards, staggered), then the blue "Here is your link" message | 900x680 | 4.0 s |

## Re-render or edit
```bash
cd source && npm install            # Remotion 4.0.x, React 18, @remotion/google-fonts
# one element as a transparent WebM
npx remotion render src/index.ts el-04-video-editor-timeline out/el-04.webm --codec=vp9 --pixel-format=yuva420p --image-format=png
# one element as a transparent PNG at frame 150
npx remotion still src/index.ts el-04-video-editor-timeline out/el-04.png --frame=150 --image-format=png
# the whole reel (needs the Prompty cut-out clip and the voice, not included)
npx remotion render src/index.ts Reel05 out/reel.mp4 --codec=h264
```
Every component takes `t` (seconds since it appeared) and is drawn at its native size, so it can be sped up or slowed down by scaling `t` (the reel plays them 1.0x to 1.9x faster). `Fit` places a component at any scale on a 1080x1920 frame.

## Notes
- Text, numbers and names inside the elements (channel name, comment usernames, subscriber counts) are illustrative; change them in `Elements.tsx`.
- Use only the numbers allowed in the main README of this folder (12 h to 3 h, 4X, 9 hours back). The reel's voice line says "over 15 hours", which was the writer's choice for that reel.
- The "You film" card uses a generic placeholder picture here. The real creator thumbnail is not included because it belongs to the creator.
- No prices or plan names appear in any element on purpose.
