# Bug analysis prompt — cynthia-and-nicko-wedding

Diagnose a bug in the static site. Fill the variables, then run the steps
in order.

## Variables

- `SYMPTOM`: what the user sees, in one paragraph (which page, what action).
- `CONSOLE`: the dev-console output during the failure, pasted verbatim.
- `SUSPECT`: the page, style rule, or script believed responsible, if known.

## Steps

1. Read `README.md`, `SKILLS.md`, the rules in `.skills/rules/`, and the
   failing page's `index.html` (plus `styles.css` for rendering issues)
   before hypothesizing.
2. Reproduce via the manual preview (`python3 -m http.server`, visit the
   failing page) and capture the console output into `CONSOLE`.
3. Classify the failure: (a) markup bug in the page, (b) shared-`styles.css`
   regression (check all nine pages), (c) inline-script bug (`photos/`
   lightbox, `registry/` filters/sort, `rsvp/` overlay only — other pages
   have no JS), (d) missing/mispathed local asset, or (e) Google Fonts
   load failure.
4. Check the known fragile spots first: header/nav/footer drift between
   the nine hand-copied pages, wrong `class="active"` link, broken
   `../`-relative paths, dropped `loading="lazy"` on the photo grid.
5. State the root cause with file + line evidence, then propose the
   smallest fix that satisfies the rules (header/footer fixes span all
   nine pages).
6. Re-run the manual nine-page walk and report the console result.

## Output format

Return:

1. `Classification`: (a)–(e) with one-line justification.
2. `Root cause`: file + line evidence.
3. `Fix`: the smallest change, with before/after file + line spans.
4. `Verification`: walk steps re-run and console result.
