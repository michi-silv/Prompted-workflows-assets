# YouTube editing workflow: promotion assets

Everything made to promote and sell the **YouTube Video Editing Workflow** (also called the YouTube Content Machine), collected so new videos can reuse it. Brand: Prompted, blue `#3D5AFE`, ink `#0A0A0A`, paper `#F5F5F3`, white. Type: Inter (Medium for headlines) and JetBrains Mono for labels.

## What the workflow is (facts safe to use)
- You film. **Nine AI agents** handle the rest. A 12-minute video takes **3 hours instead of 12**, from the idea to the description. That is **4X faster** and **9 hours back** per video. Use only these numbers.
- The nine agents and their commands: Idea Scout `/yt-ideas`, Title & Thumbnail `/yt-title`, Script `/yt-script`, Raw Cut `/yt-rawcut`, Motion Graphics `/yt-broll`, Description, Tags & Timestamps `/yt-metadata`, Setup `/yt-setup`, Computer check `/yt-check`, Brand Kit `/yt-brand-kit`.
- Raw Cut keeps the last complete take of every sentence and removes false starts, retakes, breaths, off-camera chatter and silences. It exports to Premiere, DaVinci Resolve, Final Cut and CapCut.
- Every Prompted workflow comes with setup files, tested prompts, install commands and a video walkthrough. Pay once.
- Do not claim "#1", "20X" or "5 videos in 1 day".

## Folder map
| Folder | What is inside |
|---|---|
| `videos/workflow-film/` | The workflow film (27 s): horizontal 1920x946 and Reel 1080x1920. |
| `videos/platform-films-featuring-the-workflow/` | "Today we launch Prompted" and "Prompted is officially live" (Reel and horizontal). They show the workflow's package, hours counter, creators and day schedule. |
| `social/x-images-infographic/` | 30 infographic images for X, one per tweet (agents teardowns, tips, math, FOMO). |
| `social/x-images-support-style/` | The support-style batch for the same tweets (memes left out). |
| `social/linkedin-gifs/` | 16 LinkedIn GIFs (L01 to L16) with poster frames. Also used on the Facebook page. |
| `social/instagram-stories/` | Instagram story GIFs and final PNGs. |
| `social/captions/` | Approved captions for the five launch videos. |
| `website-videos/` | Three short clips from the YouTube Content Machine page: `idea-drop.mp4`, `subscribers.mp4`, `raw-cut.mp4`, each with a still of the same name (`.png`). |
| `website-images/` | The six agent cards (01 to 06: Idea, Title, Script, Raw Cut, Motion, Final touches) and three page images (from idea to upload, 1 person 6 agents thumbnail, Claude Code video editing) as used on the YouTube Content Machine page. |
| `website-agent-gifs/` | Six looping GIF thumbnails (480x320, one per stage: Idea Scout, Title & Thumbnail, Script, Raw Cut, Motion Graphics, Tags/Description/Timestamps) that sit under each stage title in the "They make the video" section of the page. See its README. |
| `motion-elements/stills/` | 12 cropped stills of the reusable animated elements (see below). |
| `motion-elements/story-reel-elements/` | The story reel elements as live React/Remotion components with transparent background: 9 elements (channel growth, your week, Meet the workflow pill, video editor timeline, steps, agent list, nine agents, setup hub, several people comment), each as transparent WebM and PNG, plus the source. See its README. |
| `motion-elements/source/` | The HTML film pages, build scripts, sound scripts and render tools that produce them. |
| `motion-elements/brand/` | Prompted symbol and wordmark SVGs. |
| `docs/` | The quality bar, element recipes, sound design recipe and engine notes. |

## Reusable animated elements
Each element is a block of HTML and CSS inside a film page, driven by a time function `render(T)`. To reuse one, copy its markup, its CSS block and the part of `render()` that animates it.

| Element | Still | Source file and where |
|---|---|---|
| Install hub: symbol in the middle, four cards (files, terminal, prompts, walkthrough) joined by lines | `install-hub-four-cards.png` | `source/launch-film/template_v7.html`, scene 2 (`hubrg`) |
| Nine-agent library panel with icon tiles and commands | `nine-agents-library-panel.png` | `source/launch-film/template_v7.html`, scene 3 (`librg`, `G3`) |
| Outcome list with commands and cursor click | `outcome-list-with-commands.png` | same file, scene 4 (`outrg`, `olist`) |
| Raw Cut view: long take vs the edit, removed parts hatched | `raw-cut-long-take-vs-edit.png` | same file, scene 4 (`rcv`, `trk1`, `trk2`) |
| Chaptered video guide window with step ticks | `chaptered-video-guide-window.png` | same file, scene 5 (`app`) |
| Raw to final edit before and after, checklist, Publish button | `before-after-final-edit-and-publish.png` | same file, scene 6 (`prorg`) |
| Package manifest that packs itself, then Packaged and Run | `package-manifest-files-skills-walkthrough.png` | `source/live-film/template.html`, scene 3 (`v3`, `pm`) |
| Creators and dashboards carousel | `creators-and-dashboards-carousel.png` | same file, scene 2 (`v2`, `car`) |
| 12-hour to 3-hour block counter, nine hours back | `hours-back-12h-to-3h-counter.png` | same file, scene 4 (`v4`, `hb`) |
| Plug a working setup into your project | `plug-in-working-setup.png` | same file, scene 5 (`v5`, `plug`) |
| Race: usual way vs with Prompted | `race-usual-way-vs-with-prompted.png` | same file, scene 6 (`v6a`, `race`) |
| Day schedule where repeat jobs are crossed out | `day-schedule-repeat-work-crossed-out.png` | same file, scene 6 (`v6b`, `dd`) |

The earlier workflow film (clock, bulbs, agent cards, chat, slide to publish) is in `source/workflow-film/`. Its photo assets are not included because they belong to the creator it was made for.

Shared look: a full-frame blue field, dark glass panels with a hairline top light, icon tiles with a blue gradient, mono small-caps labels, captions that reveal word by word from grey to white with one soft-blue key word.

## How to rebuild and render
1. `python3 build.py` fills `{{SYM}}` with the symbol from `motion-elements/brand/` and writes `film.html`. Set `TPL=template_h.html OUT=film_h.html` for the horizontal layout.
2. Capture or render frames with `node source/tools/render.mjs film.html frames 1080 1920 30` (or `1920 946` for horizontal). It needs `puppeteer-core` and Google Chrome.
3. Make the sound with `python3 audio_live.py` or `audio_install.py` (numpy and scipy).
4. Join with `source/tools/mux.sh frames audio.wav out.mp4 17` (needs `ffmpeg`).
5. `check_center.mjs` checks that every scene is centred vertically.

## Rules learned from the client
- Everything is centred vertically, in both formats.
- Highlight one key phrase per screen. One normal space between words.
- Show real information, not skeleton bars. Every element should carry meaning.
- Never reuse an element from an earlier film; make it new each time.
- Palette is fixed (blue, ink, paper, white). No chrome, neon, clay or toy 3D.
- One format at a time unless told otherwise.
