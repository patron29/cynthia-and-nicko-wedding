# Test generator — cynthia-and-nicko-wedding

Author verification for new behavior. This repo has no test runner, so the
default output is a manual check script, not test files.

## Inputs

- The diff or feature description to cover.
- The pages it touches (nine `index.html` files + `styles.css`).

## Checklist

- [ ] Every new behavior has a step-by-step manual check: exact URLs,
  clicks, expected rendering, and the dev-console expectation.
- [ ] Header/nav/footer changes: checks cover all nine pages, each with
  its correct `class="active"` link and footer.
- [ ] Photos changes: grid, lightbox open, arrows, Esc, click-outside.
- [ ] Registry changes: each filter + sort across the 18 gifts.
- [ ] RSVP changes: overlay flow end to end through the archive note.
- [ ] Stylesheet changes: spot-check every page (shared `styles.css`
  affects all nine); confirm no layout regression on Home.
- [ ] Console expectation stated: only the Google Fonts request, no 404s.

## Output format

Return:

1. `Checks`: numbered manual steps, each with action + expected result.
2. `Gates`: the manual walk result after running them.
3. `Automation note`: only if the owner explicitly asked for automated
   tests — name the runner + config the repo would gain; otherwise state
   that no test files were added per repo convention.

## Must not

- Do not invent a test command or add a framework/runner/CI unasked.
- Do not mark a page verified unless the walk actually visited it.
