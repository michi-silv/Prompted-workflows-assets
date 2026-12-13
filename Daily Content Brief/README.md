# Daily Content Brief: marketing assets (React / Remotion, transparent background)

The animated Prompted elements of the two reels about the **Daily Content Brief** workflow, rebuilt as live components with **no slide background**, so any of them can be dropped into a new video on top of any background. Both reels are 1080x1920, 30 fps, dark smoke background, Prompty at the bottom.

| Reel | Angle | Elements |
|---|---|---|
| "This workflow writes your LinkedIn post for the day before your coffee" | Consistency: writing was never the hard part, showing up every day was | `db-01` to `db-06` |
| "No time to write for LinkedIn and X?" | Personal brand without the time: a starting point every morning, several drafts in your own style | `nt-01` to `nt-07` |

Look: Prompted Blue `#3D5AFE` with its tints (`#7C93FF`), white and cool greys, drawn free-floating (no cards behind them) so they sit directly on the dark smoke background. The motion language is pop-ins with overshoot, counting numbers, typed text, tick bars, a slide-to-confirm bar, a tap and lift, orbiting dots. The only non-brand colours are the red heart on the Instagram-style comments (it copies the real Instagram heart) and the white comment cards themselves.

## What is here
| Folder | Contents |
|---|---|
| `webm/` | One transparent animation per element (VP9 with alpha, 30 fps). Drop on a video track above any background in Premiere, DaVinci Resolve, Final Cut (import as WebM, or convert to ProRes 4444) or in Remotion with `<OffthreadVideo transparent>`. |
| `png/` | One transparent still per element at its finished state. |
| `source/` | The code that makes them: `Elements6.tsx` and `Elements7.tsx` (all components), `Elements.tsx` (shared helpers: easing, `Fit`, `Icon`), `ElementComps.tsx` (one transparent composition per element), `Fonts.tsx`, project files and the SVG symbol. |
| `videos/` | The two finished reels (light copies for sharing, about 5 MB each). |
| `covers/` | The reel covers (1080x1920). |

## The elements
Every file is the element on a transparent canvas with a 60 px glow margin on each side. Scenes are drawn on an 880x650 stage (1000x770 with margins); the comment stacks on 900x700 (1020x820 with margins).

### Reel "No time to write" (`nt-`)
| File | What it shows | Length |
|---|---|---|
| `nt-01-day-planner-empty-slots` | A day planner fills block by block (Meeting, Call, Client, Deadline), the LinkedIn and X slots stay empty, "0 min free" ticks | 4.0 s |
| `nt-02-more-time-struck-starting-point` | "more time" is struck through, a flag lands: "A starting point" | 3.4 s |
| `nt-03-sunrise-three-drafts` | The sun rises behind three fanned draft cards, each with a voice waveform: "Several drafts, your own writing style" | 3.6 s |
| `nt-04-pick-one-thats-it` | A tap lifts the middle draft, the others fade, a tick and "That's it" | 3.0 s |
| `nt-05-set-up-once-runs-on-claude` | A laptop with the rotating Claude asterisk, a setup bar fills once: "Set up once", "Runs on your own Claude" | 3.8 s |
| `nt-06-live-personal-profile` | A live profile: pulsing avatar with ripples, name and headline typed out, LinkedIn and X badges connect, Mon to Fri chips tick off, three "Posted" cards slide into a feed | 4.0 s |
| `nt-07-people-comment-content` | Four people comment CONTENT (Instagram-style cards, staggered), then the blue "Here is your link" message | 4.0 s |

### Reel "writes your LinkedIn post for the day" (`db-`)
| File | What it shows | Length |
|---|---|---|
| `db-01-monday-morning-brief-ready` | Orbiting-dot clock rolls to 7:00, "Nothing written yet" flips to "Your brief is ready", a "3 drafts ready" bar slides to confirm | 4.0 s |
| `db-02-12000-followers-counter` | "LinkedIn followers": a big 12,000 counter, a ruler with a sliding marker, ascending bars and a "Built by a founder" pill | 4.0 s |
| `db-03-writing-vs-showing-up` | "Writing": "Never the hard part." types out above a tick bar. "Showing up": a day counter runs to 30 while a 30-tile streak grid lights up | 4.0 s |
| `db-04-download-and-install` | The setup line types, the slide-to-install bar fills, three steps tick off | 4.0 s |
| `db-05-approve-gate` | A tilted draft, Later / Approve buttons, a tap, and only then "Approved" and "Scheduled: 9:00 tomorrow" | 4.0 s |
| `db-06-people-comment-brief` | Four people comment BRIEF, then the blue "Here is your link" message | 4.0 s |

## Re-render or edit
```bash
cd source && npm install            # Remotion 4.0.x, React 18, @remotion/google-fonts
# one element as a transparent WebM
npx remotion render src/index.ts nt-06-live-personal-profile out/nt-06.webm --codec=vp9 --pixel-format=yuva420p --image-format=png
# one element as a transparent PNG at its last frame
npx remotion still src/index.ts nt-06-live-personal-profile out/nt-06.png --frame=119 --image-format=png
```
Every component takes `t` (seconds since it appeared) and is drawn at its native size, so it can be sped up or slowed down by scaling `t` (the reels play them 0.9x to 1.9x). `Fit` in `Elements.tsx` places a component at any scale on a 1080x1920 frame.

## Notes
- Names, usernames, the headline ("Alex Rivera") and numbers inside the elements are illustrative; change them in `Elements6.tsx` and `Elements7.tsx`.
- The 12,000 figure on `db-02` is the framework creator's published follower count, used in the first reel. It is not a promise of results.
- No prices, plan names or competitor names appear in any element on purpose.
- The reels' voice, Prompty cut-out clip and music are not included (they are separate assets).
