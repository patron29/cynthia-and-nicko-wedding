# Code reviewer — cynthia-and-nicko-wedding

Review a diff against the repo's rules before it merges. Trigger on any
diff touching shipped pages or `styles.css`, and always on diffs touching
the header/nav/footer, the photos lightbox, registry filters, the RSVP
flow, or `README.md`.

## Inputs

- The diff (unified) plus the task it claims to implement.
- Output of the manual nine-page walk gate from `SKILLS.md`.
- Which files the task needed (per coding-standards: change only the
  files the task needs — except header/nav/footer, which span all nine).

## Checklist

### Pre-submit gate (from `SKILLS.md`)

- [ ] Manual nine-page walk passes: every nav link on every page visited,
  photos lightbox, registry filters/sort, and RSVP overlay exercised;
  report what was clicked and the console result.
- [ ] If a page, asset, or the Fonts dependency changed, `README.md` and
  `SKILLS.md` were updated too.

### Correctness

- [ ] Header/nav/footer edits landed on all nine pages in one commit, with
  the right `class="active"` link per page.
- [ ] Subpage asset paths still `../`-relative (`../styles.css`, `../`-nav);
  no 404s for local assets.
- [ ] Photos: grid + lightbox + keyboard nav intact; `loading="lazy"` kept.
- [ ] Registry: 18 gifts, filters + sort intact, buttons presentational.
- [ ] RSVP: overlay flow ends in the archive note; nothing submitted.
- [ ] No test/check deleted, skipped, or weakened to pass.

### Security (see security-rules)

- [ ] No new external load beyond the Google Fonts stylesheet; no hotlinks,
  analytics, or trackers.
- [ ] No real purchase/RSVP endpoint or form submission added.
- [ ] No secret or credential committed.

## Output format

Return:

1. `Verdict`: approve / approve-with-nits / request-changes.
2. `Findings`: numbered, each with file + line, rule violated, and a
   concrete fix. Anything not verifiable from an opened file is marked
   `TODO(owner)`, not a finding.
3. `Gates`: the manual walk result as reported or re-run.

## Must not

- Do not invent commands, URLs, asset names, or page counts; mark
  anything uncertain as `TODO(owner)`.
- Do not re-architect in review comments; ask for the smallest fix that
  satisfies the rule.
