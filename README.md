# Cynthia & Nicko — Wedding Website

A lasting copy of https://www.theknot.com/us/cynthia-espinoza-and-nicko-patron-aug-2025
(Friday, August 29, 2025, The View at Bluemont), so the site survives if the
original ever goes away. Everything it needs is in this repository; pages load
nothing from The Knot or anywhere else.

## Structure (URLs match the original paths)

- `index.html` — Home
- `our-story/`, `photos/`, `wedding-party/`, `q-a/`, `travel/`,
  `things-to-do/`, `registry/`, `rsvp/` — one `index.html` each
- `styles.css` — styles for every page except RSVP
- `rsvp/rsvp.css` — the RSVP page, which was a separate app on the original
- `site.js` — phone menu, photo viewer, registry filters, sorting and fund
  notes, and the RSVP note
- `fonts/` — EB Garamond and Public Sans (SIL Open Font License)
- `images/page/` — the small WebP copies the pages show
- `images/gallery/full/` — the 65 photos the viewer opens
- The other files in `images/` are originals. `images/web/` holds small copies
  from an earlier version of this site; no page uses them now.

## How it was made

On December 19, 2026 each of the nine public pages was saved from a normal
browser, together with its styles, and converted: scripts, trackers, outside
links to the registry's shops and The Knot's logo and adverts were taken out,
and unused styles were dropped. The text, layout and class names are the
original's. Text was compared with the saved pages, and the positions of
headings, text and pictures were measured against the live site at desktop and
phone widths.

## Search engines

This is a private family archive, so every page carries `noindex`, and
`vercel.json` sends the same for the photos. That asks search engines to stay
away; it does not stop anyone who has the link.

## Run locally

No install or build step is needed — there is no `package.json`, lockfile,
or bundler. Serve the repo root as static files:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (home) and subpaths such as
http://localhost:8000/photos/ and http://localhost:8000/our-story/.
All files are served as they are; that serve is
the production artifact.

## Deploy

The site is on Vercel at https://cynthia-and-nicko-wedding.vercel.app: the repo
root is served as it is, with no build command, and `vercel.json` adds one
header.

AI coding assistants start at [SKILLS.md](SKILLS.md); changes follow
[CONTRIBUTING.md](CONTRIBUTING.md).

No environment variables are read. `.env` files are gitignored; see
`.env.example`. There is no test or lint command configured; production
verification is the static serve above returning HTTP 200 for `/` and
each subpage.

## Known differences from the original

- The Knot's logo, adverts and "Created on The Knot" footer are left out, so
  the footer is shorter.
- The registry's buttons do nothing. The notes on the two funds open as they
  did before, without the amount form.
- The registry uses Public Sans in place of The Knot's own licensed font.
- Thirteen of the 16 gift pictures could only be saved at screen size (520px),
  because the shop refuses downloads.
- RSVP shows only the first step. Guest lookup needed The Knot's server;
  submitting shows a note that RSVPs are closed, and sends nothing.
