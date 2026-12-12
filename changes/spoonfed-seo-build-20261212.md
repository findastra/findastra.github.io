# Spoonfed: new build with search tags (2026-12-12)

Astra, 2026-12-12: "fix Spoonfed". `spoonfed/` replaced as a whole with a new `pnpm build:web` of findastra/spoonfed
branch `claude/seo-tags-20261212` (spoonfed #34, on top of #31, the same code as the build before): the title
`Spoonfed (spoonfed)`, a longer description, canonical address, Open Graph and card tags, JSON-LD and a link preview
(`spoonfed/preview-20261212.png`). The page keeps `</head>`, so the Pages workflow still adds the Google key there. The
code bundle's name changed only because it was built on another machine; the code is unchanged.

By Astra. Built with Claude Opus 5.5 (`claude-opus-5-5`).
