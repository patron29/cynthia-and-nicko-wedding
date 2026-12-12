# cynthia-and-nicko-wedding — project skill playbook

Working playbook for an agent opening the Cynthia & Nicko wedding website
repo. Prime sources: `README.md` (accurate build/source notes),
`.muse/skills/cynthia-and-nicko-wedding/SKILL.md` (agent playbook), and
`SKILLS.md` (this system's index).

## What it is

Multi-page static replica of the couple's The Knot wedding website
(Cynthia Espinoza and Nicko Patron, Friday, August 29, 2025, The View at
Bluemont, Bluemont, VA — wedding has taken place; the site is an archive
copy). Repo `patron29/cynthia-and-nicko-wedding`, branch `main`. All
assets are local; nothing hotlinks The Knot. No backend, no database, no
form submission — RSVP submit shows an archive note and registry "Add to
cart" buttons are presentational only.

## Stack

- Hand-written HTML + one shared `styles.css` (~10 KB) + tiny vanilla
  inline `<script>` blocks (no framework, no modules, no bundler).
- Cormorant Garamond via Google Fonts CDN (the only external dependency).
- Inline JS in three pages only: `photos/` (65-photo lightbox), `registry/`
  (18-gift filters + sort), `rsvp/` (overlay flow). All other pages are
  pure HTML+CSS.
- No manifest, no build step, no tests, no env vars, no secrets.

## Exact commands

None — no install, build, test, or lint commands. Local preview only:

```bash
cd /Users/npatron/projects/cynthia-and-nicko-wedding
python3 -m http.server 8000
# open http://localhost:8000/ and visit /, /our-story/, /photos/,
# /wedding-party/, /q-a/, /travel/, /things-to-do/, /registry/, /rsvp/
```

## Where things live

- `index.html` — Home; `our-story/` (19 milestones); `photos/` (65-photo
  grid + lightbox); `wedding-party/` (12 people); `q-a/` (9 questions);
  `travel/`; `things-to-do/`; `registry/` (18 gifts, filters + sort);
  `rsvp/` (overlay flow, archive note on submit).
- `styles.css` — single shared stylesheet.
- `images/` — all local assets (hero, venue, theme, story-01..23,
  party-*.jpg, gallery/full/gallery-01..65.jpg).

## Playbook

1. Confirm `main` and a clean tree; read `README.md` first (sources +
   known-differences sections matter).
2. Read `index.html` and `styles.css` fully; skim one scripted subpage.
3. Serve and click every nav link on every page; exercise the lightbox,
   filters/sort, and RSVP overlay to the archive note.
4. Check the console (only expected network call is Google Fonts).

## What NOT to do

- Do not invent build/test/lint commands — none exist.
- Do not add a backend, form submission, purchase links, analytics, or
  dependencies. Inert archive behavior is deliberate.
- Do not re-add The Knot chrome beyond the footer credit.
- Do not push to GitHub unless explicitly asked.
