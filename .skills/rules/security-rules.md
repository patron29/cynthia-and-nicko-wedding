# Security rules — cynthia-and-nicko-wedding

Always-on security rules for every change. The site is fully static with
no backend, no env vars, and no secrets — the attack surface is external
references and accidental data collection.

## Secrets and config

- There are no secrets, env vars, or credentials in this repo. Keep it that
  way: never add API keys, tokens, or form endpoints.

## External references

- The only allowed external load is the Google Fonts stylesheet for
  Cormorant Garamond. Do not add CDNs, analytics, trackers, hotlinked
  images, or outbound purchase/RSVP links — all assets are local by design
  (nothing hotlinks The Knot).
- Registry item images were never captured and no purchase links were
  verifiable; keep "Add to cart" presentational and the Store filter
  labeled as-is. Do not invent outbound links.

## Inert behavior

- RSVP submit must keep showing the archive note and sending nothing
  anywhere. No backend, no form submission, no analytics events on submit.
- Do not add `robots.txt`, `sitemap.xml`, or Open Graph tags unasked —
  archive visibility is the owner's call.

## Privacy

- Page text, photos, and names are real people's wedding data. Do not add
  anything that transmits visitor or couple data off the page. Do not copy
  site content into commits, issues, or screenshots shared outside the owner.
