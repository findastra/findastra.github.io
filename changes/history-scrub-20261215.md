# The phone number scrubbed from this repo's history (2026-12-15)

Astra, 2026-12-15: "scrub it" (the number was taken off the live site on 2026-12-13, #232; it was still in older
commits of this public repo).

- **Rewritten with git-filter-repo:** every commit from 2026-10-18 (when the Contact card first listed it) to
  2026-12-13 had the number in `index.html`. Both forms, `(206) …` and the `tel:` link, were replaced in every
  past version of every file, and all 30 branches were force-pushed. `main`'s files are byte-for-byte what they were;
  only commit IDs changed. In the 27 old branches the only change is that line, which now reads `[phone removed]`.
- **Checked:** a fresh clone of every branch has no copy of the number; the Pages deploy and the No phone number check
  passed on the new `main`. The hub, `findastra/findastra` and `portfolio-puffer` histories never had it. Pull request
  #10's description listed it too; that line was edited.
- **Every commit ID from 2026-10-18 on changed.** Links to old commit IDs in notes and handoffs no longer point into
  `main`'s history.
- **Old copies of this repo** (Astra's PC, any assistant's clone) still have the number in their history. Don't push from
  them: re-clone, or `git fetch origin` then `git reset --hard origin/main` on `main` and delete the old branches.
- **Still on GitHub until GitHub Support removes them:** the old commits by their exact ID, and the read-only pull request
  refs of #10 to #232. Astra sends GitHub Support the request (it needs her account), and deletes the old revision of
  #10's description from its edit history.

By Astra. Built with Claude Opus 5.5 (`claude-opus-5-5`).
