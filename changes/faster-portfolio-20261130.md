# Faster portfolio, same look (2026-11-30)

Astra, 2026-11-30: "my portfolio page is laggy and glitchy, without changing any of the UI, can you make it run faster?"

Measured in a headless browser at 1280 px before and after (same page, same machine):

| | Before | After |
|---|---|---|
| CPU sitting at the top | 18% of a core | 6% |
| CPU sitting at the bottom | 17% | 2% |
| Frames a second at the bottom | 18 | 58 |
| Long stalls while scrolling the whole page | 87 (up to 195 ms) | 12 |
| CSS animations running | 1,066 | 15 |
| Load event | 9.9 s | 4.8 s |

What changed (nothing you see):

- **The Rainbow Maker's spray** (`cyber.js`, `rainbowSpray`) measured its picture and cleared a window-sized canvas every
  frame, forever, wherever you were on the page: the biggest cost. It now sleeps while its picture is off screen and no
  sparkle is still flying.
- **Sparkles off screen hold still** (`cyber.js`, last block; `.sparkles.offscreen` in `cyber.css`). They resume as they
  come within 200 px of the window. A sweep of the whole page at computer and phone sizes found no visible group paused.
- **The menu pole** worked out the lit floor and the scroll sparkle on every scroll event, measuring every section each
  time, and reset the page color `--now` each time (which restyles every sparkle). Now at most once a frame, the color only
  when the floor changes, and the sparkle's stops are measured again only when the page changes size.
- **The code rain** and **three arcade canvases** (Cyber Dome, Sparkle creator preview, Sparkle catcher when no set is
  playing) skip drawing while off screen and pick up where they were. A set in play, and a broken dome, keep running.
- **The embedded pages** (Cooling Tower model, Pocket Message Board, System Map) load as they near the screen
  (`loading=lazy`).
- **Instagram picture warming** (`feeds-20261029.js`) starts when the feeds are within about three screens, not at once.
- `index.html`: `?v=` bumped for `cyber.css`, `cyber.js`, `games-20261027.js`, `feeds-20261029.js`.

Checked: the live and new versions side by side at four spots (hero, Rainbow Maker, arcade, jar) look the same; the lit
floor, the scroll sparkle's position and the floor color match; each arcade canvas draws once on screen; no new page
errors (`THREE is not defined` is on `main` too).

Not done, could help more: the two Discord galaxy GIFs (about 5 MB and 4 MB, from ai-discord-presence) are shown about 40 px
wide in the AI Discord Presence card; a small copy would save about 9 MB but would be a copy that does not follow its
original, so it needs Astra's OK.

Claude Opus 5.5 (`claude-opus-5-5`), 2026-11-30.
