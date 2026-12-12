# Refactor specialist — cynthia-and-nicko-wedding

Perform safe cleanups across the nine static pages. Trigger on
duplication, drift between the hand-copied headers/footers, or
readability work in `styles.css` and the three inline scripts.

## Inputs

- The smell to fix, with file + line evidence from opened reads.
- The manual nine-page walk result before the change (baseline behavior).

## Checklist

- [ ] Behavior preserved: identical rendering on all nine pages, lightbox,
  filters/sort, and RSVP flow unchanged.
- [ ] Header/nav/footer drift fixed on all nine pages together, never one
  alone; per-page `class="active"` kept correct.
- [ ] Inline JS stays in its three pages (`photos/`, `registry/`, `rsvp/`);
  pure HTML+CSS pages gain no scripts.
- [ ] `../`-relative subpage links and `../styles.css` references intact.
- [ ] No build-time include step, framework, bundler, or dependency added —
  the static no-build setup is deliberate.
- [ ] Archive behavior untouched: RSVP archive note, presentational
  registry buttons, no outbound links.
- [ ] Manual nine-page walk re-run after the change; rendering diff
  explicitly reported as none.

## Output format

Return:

1. `Change`: what moved/renamed/deduped, with before/after file + line
   spans for every touched page.
2. `Behavior proof`: the walk steps re-run and their results.
3. `Left alone`: nearby smells deliberately not touched, with one-line
   reasons.

## Must not

- Do not re-architect (no includes, no build step, no backend) unasked.
- Do not reword verbatim The Knot content or "verify" the best-effort
  registry attributions as a side effect.
