# Reference map: 6 AI agents for your YouTube videos

The first Animated System Map, kept as the reference for every map that follows. Its look and motion are the approved standard: when a new map is made, it should reach this level.

| | |
|---|---|
| Concept | Six AI agents that take a YouTube video from idea to upload: Idea Scout, Title & Thumbnail, Scriptwriting, Raw Cut, Motion Graphics, Tags/Description/Timestamps |
| Headline | "6 AI agents for your YouTube videos" |
| Keyword | PROMPTED |
| Palette | YouTube Red `#FF0033` on near-black `#0A0A0A` |
| Centrepiece | Molecular brain with the YouTube play icon at its core |
| Animated layout | Agent Network (6 stages, 4 s each) |

## What is here
| Folder | Contents |
|---|---|
| `video/` | `youtube-6-agents-loop.mp4`: the final 30 s loop (1080x1350, 30 fps, silent). `workflow-blueprint-8-agents-loop.mp4`: an earlier 30 s loop of the Workflow Blueprint layout in Prompted Blue, with 8 stages, kept as a second motion reference (spotlight across the dot grid, connector comets) |
| `stills/` | The post cover, frame 850 of the loop, at 1x and 2x |
| `mockups/` | The three static layouts from the prototyping step, at 1x and 2x: Agent Network (the final version), Workflow Blueprint and Command Console (both from the first round, in Prompted Blue) |
| `source/layouts/` | The HTML of the three layouts, `common.css`, the images they use and `render.sh` (HTML to PNG with headless Chrome) |
| `source/motion/` | The Remotion project: `AgentNetwork.tsx` (this map), `WorkflowBlueprint.tsx` (the blueprint loop), `shared.tsx` (the effect library), `brain.js` (brain geometry), the generated page markup and anchors, and the images |

## How it moves
- **0 to 1.5 s:** the brain lights up and a wave ripples out of the YouTube icon.
- **1.5 to 25.5 s:** six stages, 4 s each. A comet signal runs round the ring to the next node and up the leader line to its card. The card gets a sweeping red gradient border and does its own action: outlier thumbnails are scanned and #3 is picked, the thumbnail is scanned, a light runs down the script, the timeline is swept while the cut timer runs 41:12 to 12:04 and the cut count climbs to 38, clips fill progress bars, the checklist fills. The 03 to 04 handoff routes through the YouTube icon, which sends a wave across the brain.
- **Throughout:** approval steps fill one by one, the "Idea to upload" slider runs from 0m to 2h 58m, the brain drifts and fires pulses, and the region facing the active stage lights up.
- **25.5 to 30 s:** the signal returns to the core, the PROMPTED chip flares with two ripples, then the counters rewind so the loop joins cleanly.

## Re-render
```bash
cd source/motion && npm install
npx remotion render AgentNetwork out/youtube-6-agents-loop.mp4 --codec=h264 --muted
npx remotion still AgentNetwork out/youtube-6-agents-still.png --frame=850
npx remotion render WorkflowBlueprint out/workflow-blueprint-loop.mp4 --codec=h264 --muted
```
Layout PNGs: `cd source/layouts && ./render.sh 1-agent-network.html out.png 2`.

## Notes
- The times, cut counts, score and subscriber count come from the brief. Check them before reusing.
- The Workflow Blueprint and Command Console mockups still have the first round's longer copy and the "A system for Claude Code" header tag; only the Agent Network went through every revision.
- `AgentNetwork.tsx` here is the hand-built original. New maps use the generic `NetworkLoop` in the `motion-linkedin-posts` skill, which reproduces this one from a short config.
