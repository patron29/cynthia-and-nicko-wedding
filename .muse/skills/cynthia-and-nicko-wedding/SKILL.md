# cynthia-and-nicko-wedding — agent skill

Working playbook for an agent opening the Cynthia & Nicko wedding website
repo. Read `README.md` at the repo root first (accurate build/source notes);
this skill is the operational companion to it.

## What it is

Multi-page static replica of the couple's The Knot wedding website
(Cynthia Espinoza and Nicko Patron, Friday, August 29, 2025, The View at
Bluemont, Bluemont, VA — wedding has taken place; the site is an archive
copy). Repo: `patron29/cynthia-and-nicko-wedding`, branch `main` (HEAD
`0aa3655` "v2: update README for full-size gallery images"). Built
November 23, 2026 as the "v2 Exact-Replica Build". All assets are local;
nothing hotlinks The Knot. No backend, no database, no form submission —
RSVP submit shows an archive note and registry "Add to cart" buttons are
presentational only.

## Stack

- Hand-written HTML + one shared `styles.css` (~10 KB) + tiny vanilla
  inline `<script>` blocks (no framework, no modules, no bundler).
- Cormorant Garamond via Google Fonts CDN (closest match to The Knot's
  serif; the only external dependency).
- Inline JS lives only in three pages: `photos/` (65-photo lightbox with
  keyboard nav), `registry/` (18-gift filters + sort), `rsvp/` (overlay
  flow ending in an archive note). All other pages are pure HTML+CSS.
- No `package.json`, no manifest, no build step, no tests, no env vars,
  no secrets. No `AGENTS.md` / `CONTRIBUTING.md`.

## Exact commands

None — the repo has no install, build, test, or lint commands.

Local preview only (the sole verification that exists):

```bash
cd /Users/npatron/projects/cynthia-and-nicko-wedding
python3 -m http.server 8000
# open http://localhost:8000/ and visit /, /our-story/, /photos/,
# /wedding-party/, /q-a/, /travel/, /things-to-do/, /registry/, /rsvp/
```

Or curl all nine pages plus `/styles.css` — every one should return 200.

## Where things live

```text
index.html              # Home -> / (wedding-day cards, story preview, registry links)
our-story/index.html    # Our Story, 19 milestones
photos/index.html       # Photos, 65-photo grid + lightbox (inline <script>)
wedding-party/index.html# Wedding Party, 12 people + closing photo
q-a/index.html          # Q + A, 9 questions
travel/index.html       # Travel, Dulles and Reagan airports
things-to-do/index.html # Things to Do
registry/index.html     # Registry, 18 gifts, filters + sort (inline <script>)
rsvp/index.html         # RSVP overlay flow, archive note on submit (inline <script>)
styles.css              # single shared stylesheet (white bg, black Cormorant serif)
images/                 # all local assets: hero.jpg, venue.jpg, theme-*.png/jpg,
                        # story-01..23, party-*.jpg, gallery/full/gallery-01..65.jpg
README.md               # build notes: structure, asset sources, known differences
```

One folder per subpage, each with its own `index.html`; subpages link
`../styles.css` and use `../`-relative nav links. Every page repeats the
same header (garland + spray images, `Cynthia & Nicko` title, 9-link nav
with `class="active"` on the current page) and the same `C&N / 8.29.2025`
footer.

## Bootstrap (agent run steps)

1. `ls -la`, `git status`, `git log --oneline -5` — confirm `main` at
   `0aa3655` and a clean tree.
2. Read `README.md` (sources + known-differences sections matter: store
   attributions are best-effort, registry has no real purchase links,
   gallery is 65 verified UUIDs vs a 66 count seen in the crawl).
3. Read `index.html` and `styles.css` fully; skim one subpage (`photos/`
   shows the grid + lightbox pattern, `registry/` the filter pattern).
4. Serve with `python3 -m http.server` and click every nav link on every
   page; exercise the photos lightbox (arrows, Esc, click-outside), the
   registry filters/sort, and the RSVP overlay through to the archive note.
5. Check the console for failures (only expected network call is Google
   Fonts).

## Buff up (concrete improvements from inspection)

- **Header/footer/nav are hand-copied on all nine pages** (same as the
  masaninc pattern): any header, nav, or footer change must be made on
  all nine pages in one commit. A tiny build-time include step would
  remove this hazard, but the static no-build setup is deliberate — do
  not add one unasked.
- **Nav active state is `class="active"` only** (underline style); adding
  `aria-current="page"` per page would match the masaninc convention.
- **Photos page loads 65 full-size JPEGs** (grid uses full files with CSS
  square-crop + `loading="lazy"`; thumbnails were dropped at deploy).
  Page weight is the main perf cost — regenerating a 300px thumbnail set
  is the obvious follow-up.
- **Registry store attributions are best-effort** per the README and item
  images were never captured; do not present the Store filter as verified
  data, and keep "Add to cart" presentational (no outbound links exist).
- **No `robots.txt` / `sitemap.xml` / Open Graph tags**; do not add them
  unasked — archive visibility is the owner's call.
- **Missing agent hygiene only:** consider `AGENTS.md` + `CONTRIBUTING.md`
  (branch/commit rules, the nine-page header/footer rule, what not to
  change). No code scaffolding is needed.

## What NOT to do

- Do not invent build/test/lint commands — none exist.
- Do not add a backend, form submission, purchase links, analytics, or
  dependencies. The inert archive behavior (archive note, presentational
  buttons, no data sent anywhere) is deliberate.
- Do not re-add The Knot chrome beyond the footer credit, and do not add
  real outbound purchase/RSVP endpoints without the owner.
- Do not push to GitHub unless explicitly asked.
