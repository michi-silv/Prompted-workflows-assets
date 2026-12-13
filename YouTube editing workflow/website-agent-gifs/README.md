# Website agent GIFs

Six looping GIF thumbnails for the "They make the video" section of the YouTube Content Machine page. Each one sits right under its stage title and shows that agent doing its job.

| File | Stage | Command | What the loop shows |
|---|---|---|---|
| `01-idea-scout.gif` | Idea Scout | `/yt-ideas` | Ideas light up one by one, each with its outlier score and views in the first 24 hours |
| `02-title-thumbnail.gif` | Title & Thumbnail | `/yt-title` | Title options get a vidIQ score, the best one is picked and typed out under the thumbnail |
| `03-script.gif` | Script | `/yt-script` | A spoken waveform turns into a script: hook, structure, ending |
| `04-raw-cut.gif` | Raw Cut | `/yt-rawcut` | Retakes and silences are marked, cut, and the length drops from 38:20 to 12:04 |
| `05-motion-graphics.gif` | Motion Graphics | `/yt-broll` | Four b-roll frames pop in, each animating (collage, ranking, subscriber counter, kinetic text) |
| `06-tags-description-timestamps.gif` | Tags, Description & Timestamps | `/yt-metadata` | Description, chapters and tags tick off, then "Ready" |

## Specs
- 480 x 320, 20 fps, 6 second loop, about 1 to 2.5 MB each (10.8 MB for the set).
- GIFs cannot have smooth rounded corners. Round them on the page: `border-radius: 22px; overflow: hidden`.
- Text gets small below about 360 px wide.

## Things to know
- The thumbnail in `02` and `06` is Lorenzo's "Il mio team di 6 agenti" thumbnail, so that text is in Italian. The Raw Cut frame in `04` is a frame of Lorenzo.
- Sample numbers are illustrative: the video titles, view counts, scores (58, 71, 94), the "38:20" raw length, the "3 retakes, 2 silences" and "Ready 2h 58m". The "12:04" and "3 hours, not 12" match the page.
- The YouTube and Premiere marks are small generic badges, used only because the page names both.

## How they were made
With the `GIFs for workflow` skill in the `michi-silv/Prompted` repo. Give it the stage list (or a screenshot of the section) and any real images, review the live preview, then export the GIFs and a ZIP. The scenes for this set are in that skill's `templates/youtube-content-machine/`.
