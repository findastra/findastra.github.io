# Spoonfed: one name, one spot, and where your location goes

New build of `spoonfed/` from findastra/spoonfed `main` at c71141d (spoonfed#31, merged 2026-12-02; spoonfed#8 on the
same `main` changes no built file). What visitors see:

- **One name, one spot:** two places of one chain are one spot. A name rolled today, or on screen, doesn't roll again
  today, the row shows each name once and never the pick's name (no more two Chick-fil-As), and ten Starbucks get one
  chance in a roll, at the nearest one.
- **Where your location goes:** the "Where are you?" card says, under My location, that it is rounded to about a block,
  sent only to Google to find food, and never saved by Spoonfed.
- Saved spots stay: no stored key was renamed or changed; today's rolled names are kept under a new key in the
  visitor's own browser.

Built with `corepack pnpm install --frozen-lockfile` and `corepack pnpm build:web` (base address `/spoonfed`; Spoonfed's
99 tests pass). No key is in any file: the Pages workflow adds it to `spoonfed/index.html` as the site deploys. No asset
points into `node_modules`.

Astra's answer to the 2026-12-02 question deck, question 9 (2026-12-03, "All recommended"): publish Spoonfed's 11-21 fix
on findastra.github.io. By Claude Opus 5.5 (`claude-opus-5-5`), 2026-12-03 (card 511, agent workflow fixes).
