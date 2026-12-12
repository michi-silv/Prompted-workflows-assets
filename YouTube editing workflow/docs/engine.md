# Engine reference

Files (all under `examples/`):
- `shared/video.js`: helper block copied into every film (everything above its first `/* ---- 1 */` marker): `bez`, easings `EO EI EIO EX LIN`, `cl`, `tw(t,a,b,ease)` (0..1 progress between times), `mix`, `rnd`, `S(el,opts)` (opacity/translate/rotate/scale/blur in one call), `typeTo`, `decode` (glyph scramble, avoid it unless the client likes it), `def(n,t0,t1,init,fn)`, `q/qa` (query inside scene n), `fadeIn`.
- `shared/stage.css`: base classes for UI pieces (`.tile`, `.tcard`, `.pb`, `.glow2` ...). Treat as raw material; the the creator film overrides many of them.
- `shared/pf.py`: Python SVG icon set and helpers.
- `workflow-film/film2_build.py`: builds `film2.html` (or `reel2.html` with `REEL=1`): concatenates CSS, per-scene markup `L[n]`, and JS. `film2.js` holds the scene functions. `film2.css`, `film2_extra.css`: styles. `reel2.css`: 9:16 overrides. `remap2.py`: time remap table. `audio2.py`: score. `sb_build.py` + `sb.css`: storyboard page. `rows.json`: capture times per scene. `assets/`: cropped client images.

## Scene pattern
```js
def(5, 9.0, 11.2,            // layer id, start, end (original timeline, seconds)
  () => { /* init: measure DOM, build children */ },
  (t) => {                   // t = local seconds since start
    const p = tw(t, 0, .4, EO);          // 0..1 over 0-0.4 s, ease-out
    S(q(5,'.card'), {a:p, y:(1-p)*40, s:.9+.1*p, b:(1-p)*8});
  });
```
`render(To)` maps output time to scene time with `inv()`, shows only layers whose window contains the time, runs init once, then the function. Set `window.render`, `window.M` (forward remap for the capture script) and `window.TOTAL`.

## Time remap
`SEG=[(ref0,ref1,factor),...]` stretches (factor>1) or removes (factor 0) parts of the timeline. Apply the same `M(t)` to every audio event time and to storyboard labels. Add more reading time by raising a factor, never by editing scene code. Total length = `M(last)`.

## Sizes and units
Every layer is a container (`container-type:inline-size`), so `cqw` = 1% of the stage width (19.2 px at 1920, 10.8 px at 1080). Write sizes in `cqw` and the same CSS scales to the Reel. Horizontal stage: 1920x946 (2.03:1 like the reference). Reel: 1080x1920 with `reel2.css` loaded last.

## Pitfalls that cost time (check these first when something looks wrong)
- **Class-name collisions** with `stage.css`: `.ch` (code header), `.grp` (list group, adds a grey background to the whole frame), `.cw`... Use unique prefixes for new classes and check the computed background of the full-frame element if a scene looks washed out (`document.elementsFromPoint`).
- **Percentage padding** refers to the containing block's width, so a small tile with `padding:18%` becomes huge. Use `cqw` padding.
- **`S()` overwrites `transform`.** Put a CSS centering transform in `opts.base` (for example `base:'translate(-50%,-50%)'`) or centre with margins.
- **Flex/grid children** that contain inline SVG need explicit sizes (`grid-template-columns:100%` or `width:100%;height:100%`), or the SVG falls back to its intrinsic size.
- **Typewriter text** must be built as per-character spans inside one inner block, otherwise a grid container stacks the letters vertically.
- **Colour substitution** passes (palette swaps) can silently flip intended colours (white to dark); re-check text-on-accent frames after any global replace.
- **Fonts**: the page loads Instrument Sans and JetBrains Mono from Google Fonts; wait for `document.fonts.ready` before capturing (the render script does).
- **Stale builds**: after editing, rebuild the HTML, recapture, rebuild the storyboard, then publish. Verify with a pixel or text check.
- **Shell quoting**: write multi-line Python patches to a file instead of inline `sed` with quotes; a failed `sed` once left an old bug published.
- Check the ordering of replacements when patching files with Python `str.replace`: assert the target string exists.

## Rendering numbers
750 to 810 frames at 1920x946 take about 2 minutes; at 1080x1920 about 2.5 minutes. Encode with crf 16 (horizontal) or 17 (Reel). Output size is about 4 to 6 MB for 27 s.
