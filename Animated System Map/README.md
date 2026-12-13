# Animated System Map: LinkedIn motion posts (React / Remotion)

An **Animated System Map** is a 30-second looping portrait video that shows a whole workflow on one screen and then shows it working. A signal travels from stage to stage, each stage lights up and does its job, the numbers count up, and the loop ends on a "Comment KEYWORD and I'll send you the system" call to action. On LinkedIn it is a native video post that works as a lead magnet.

Every map in this folder is built the same way: three static layouts first, then the chosen layout rebuilt live in Remotion and animated. They are generated with the `motion-linkedin-posts` Claude Code skill.

## What one map is made of
| Part | What it shows |
|---|---|
| Header | Creator avatar and name, plus a follower pill with the platform logo (e.g. "9K subscribers" with the YouTube logo) |
| Headline | One light line: "N AI agents for [outcome]", where N is the number of stages shown |
| Stages | One card per stage, in flow order. Each card has a number, what the step does ("Cut the take"), the agent that does it ("Raw Cut"), a visual preview and the file it hands over |
| Centrepiece | An animated object in the middle with the brand or platform logo at its core (molecular brain, particle ring) |
| Live panels | Approval steps that fill as stages finish, and a time counter with a slider ("Idea to upload: 2h 58m") |
| CTA | "Comment KEYWORD and I'll send you the system.", with the keyword in a lit chip |

## The look
Premium and visual come first. A map should look like a carefully designed product, not a slide.
- **Visuals over words.** Ranked thumbnails, a score ring, a footage frame above a timeline, clip grids, checklists. No paragraphs.
- **Never repeat a title.** The section says what the step does and the line under it names the agent. They are always different.
- **No empty space.** Equal cards fill both columns from top to bottom, and the centre panels line up with their edges.
- **The palette fits the topic.** Dark with one accent has worked best so far, but it is not a rule: a light, warm or brand-coloured map is fine when it suits the subject. Presets so far: Prompted Blue `#3D5AFE` and YouTube Red `#FF0033`, each on near-black `#0A0A0A`.
- **Type:** Inter 300/400/500 and JetBrains Mono for files and timers. Headline 56 to 62 px on one line, labels 14 to 16 px.

## The motion
| Time | What happens |
|---|---|
| 0 to 1.5 s | The centrepiece wakes up: glow, a gradient ring around the logo, a wave out of the core |
| 1.5 to 25.5 s | One stage at a time. A comet signal runs the real connector, the card gets a sweeping gradient border, the stage does its own action (thumbnails scanned, timeline cut, clips rendered, checks filled), its file lights up and the approval fills |
| 25.5 to 29 s | The signal returns to the core and the CTA flares |
| 29 to 30 s | Counters and the slider rewind, so the last frame joins the first with no jump |

Always running underneath: the centrepiece drifts and pulses, a soft glow moves behind it, and a light keeps travelling around the CTA border. Every effect's exact settings live in the skill's `references/motion-playbook.md`.

## Folder layout
`Reference/` holds the first map, the approved standard for look and motion: start there to see what a finished map looks like.
Every new map gets its own folder, named `YYYY-MM-DD_<slug>`, with the same structure:
```
Animated System Map/
  README.md
  2026-11-25_youtube-6-agents/
    README.md          the concept, keyword, palette and which layout was animated
    video/             <slug>-loop.mp4 (30 s, 1080x1350, 30 fps, silent H.264)
    stills/            <slug>-still.png (post cover) and the 2x version
    mockups/           the three static layouts as PNG (Agent Network, Workflow Blueprint, Command Console)
    source/            the layout HTML, post.config.tsx and anchors, enough to re-render
```

## Spec
| | |
|---|---|
| Canvas | 1080 x 1350 px (4:5 portrait) |
| Length | 30 s seamless loop, 900 frames at 30 fps |
| Video | H.264, yuv420p, CRF 14, no audio |
| Still | Frame 850 (all stages complete, CTA lit) |

## Make a new one
In Claude Code, paste the concept and ask for an animated LinkedIn post, or type `/motion-linkedin-posts`. The skill asks for the palette, the CTA keyword and the header, shows three static layouts to choose from, then animates the chosen one(s) and hands over the MP4 and still.

## Re-render or edit
```bash
cd source && npm install        # Remotion 4.0.x, React 18, @remotion/google-fonts
npx remotion render <CompositionId> out/<slug>-loop.mp4 --codec=h264 --muted
npx remotion still <CompositionId> out/<slug>-still.png --frame=850
```
Text, stages and timings are set in the layout HTML and `post.config.tsx`. After editing the HTML, run the skill's `prepare_motion.py` again so the motion lines up with the new layout.

## Maps
| Date | Map | Keyword | Palette | Files |
|---|---|---|---|---|
| 2026-11-25 | 6 AI agents for your YouTube videos | PROMPTED | YouTube Red | [`Reference/`](Reference/) |

## Notes
- Numbers inside a map (minutes, cuts, scores, follower counts) come from the brief. Check them before posting.
- Thumbnails and footage in previews belong to the creator whose system is shown.
