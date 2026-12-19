# Coding standards — cynthia-and-nicko-wedding

Always-on rules for every change. Hand-written HTML + one shared
`styles.css` (~10 KB) + tiny vanilla inline `<script>` blocks. No
framework, no modules, no bundler, no build step.

## Language and strictness

- Plain HTML + CSS; vanilla JS only where it already exists. No compiler,
  no bundler, no lint gate — keep it that way; do not add a build step,
  include system, framework, or dependency unasked.
- Change only the files the task needs — except the header/nav/footer,
  which are hand-copied on all nine pages and must change on all nine in
  one commit (see below).
- Inline JS lives only in three pages: `photos/` (65-photo lightbox),
  `registry/` (18-gift filters + sort), `rsvp/` (overlay flow). All other
  pages are pure HTML+CSS; keep them that way.

## Imports and module layout

- One folder per subpage, each with its own `index.html`; subpages link
  `../styles.css` and use `../`-relative nav links. New pages (owner's call
  only) follow the same layout.
- Every page repeats the same header (garland + spray images, `Cynthia &
  Nicko` title, 9-link nav with `class="active"` on the current page) and
  the same `C&N / 8.29.2025` footer. Nav active state is `class="active"`
  only; any new page marks its own link.
- The only external dependency is Cormorant Garamond via Google Fonts CDN.
  All images are local under `images/`.

## Domain conventions

- **Archive behavior is deliberate:** RSVP submit shows the archive note
  (RSVPs closed May 31, 2025; wedding took place August 29, 2025) and sends
  nothing anywhere; registry "Add to cart" buttons are presentational with
  no outbound links. Never wire real endpoints unasked.
- **Content fidelity:** page text is verbatim from the original The Knot
  crawl (see `README.md` Sources). Do not reword bios, Q+A, or milestone
  text as a side effect; do not present the best-effort registry Store
  attributions as verified data.
- **Photos:** the grid uses square copies in `images/web/`; the lightbox opens
  the full-size `images/gallery/full/gallery-NN.jpg`. Give every `<img>` a
  width and height. Keep `loading="lazy"` on grid images.
- **The Knot chrome:** only the footer "Created on The Knot" credit exists;
  do not re-add original-site branding.

## Third-party usage limits

- Google Fonts (Cormorant Garamond) is the only allowed external load. No
  analytics, trackers, backends, or additional CDNs.
- No asset allowlist file exists; the rule is simpler — every asset must be
  local under `images/` except the Fonts stylesheet.
