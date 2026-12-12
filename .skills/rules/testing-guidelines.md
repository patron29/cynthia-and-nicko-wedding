# Testing guidelines — cynthia-and-nicko-wedding

Always-on testing rules for every change. The repo has no test runner, no
test files, and no test config — verification is a manual browser walk of
all nine pages.

## The only gate

Serve the repo root and walk the site by hand:

```bash
cd /Users/npatron/projects/cynthia-and-nicko-wedding
python3 -m http.server 8000
# open http://localhost:8000/ and visit /, /our-story/, /photos/,
# /wedding-party/, /q-a/, /travel/, /things-to-do/, /registry/, /rsvp/
```

Or curl all nine pages plus `/styles.css` — every one should return 200.

## What to check before submitting

- Click every nav link on every page; confirm the 9-link nav, the correct
  `class="active"` link, and the `C&N / 8.29.2025` footer on each.
- Photos: grid renders, lightbox opens, arrows/Esc/click-outside all work.
- Registry: all three filters + sort work across the 18 gifts; "Add to
  cart" buttons do nothing outbound.
- RSVP: overlay flow runs end to end and submit shows the archive note;
  nothing is submitted anywhere.
- Dev console: the only expected network call is Google Fonts; no 404s for
  local `images/` assets or `../styles.css`.

## Rules for new tests

- Do not invent a test command — none exists. Do not add a test framework,
  runner, or CI unasked.
- If the owner asks for automated tests, co-locate them with a documented
  runner the repo actually gains (manifest + config committed together),
  and update `SKILLS.md` and `.skills/config.yaml` gates in the same change.
- Never delete, skip, or weaken a check to make a change pass; a failing
  manual check blocks submission.
