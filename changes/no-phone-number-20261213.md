# No phone number on the site (2026-12-13)

Astra, 2026-12-13: "how many times have i asked to take my phone number off my portfolio website? do it and deploy."

- `index.html`: the phone line is gone from Audra's Contact card (email and LinkedIn stay).
- `AGENTS.md`: the rule that listed "email and phone" in the Contact section, which kept bringing the number back, now
  says no phone number anywhere on the site, ever, with her words.
- `.github/workflows/no-phone-number-20261213.yml`: fails any pull request or push to main that puts a `tel:` link or a
  phone number in the site's HTML, scripts or data again (checked against the old page: it catches the number).
- Not changed: the number is still in this public repo's git history (older commits). Removing it from history means
  rewriting `main`, which needs Astra's OK.

By Astra. Built with Claude Opus 5.5 (`claude-opus-5-5`).
