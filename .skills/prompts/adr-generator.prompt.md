# ADR generator prompt — cynthia-and-nicko-wedding

Draft a new Architecture Decision Record from a proposal. Fill the
variables, then run the steps in order. Note: this repo has no `docs/adr/`
tree yet — the first ADR creates it.

## Variables

- `PROPOSAL`: the decision to record, in one paragraph.
- `STATUS`: `Proposed` (flip to `Accepted` when agreed).
- `DATE`: today's date, YYYY-MM-DD.
- `NUMBER`: next free ADR number (see step 2).

## Steps

1. Read `README.md`, `SKILLS.md`, `.skills/config.yaml`, the rules in
   `.skills/rules/`, and
   `.muse/skills/cynthia-and-nicko-wedding/SKILL.md` before drafting.
   Every path, page count, asset name, and command in the ADR must come
   from those files or from source you open — never invent; mark anything
   uncertain as TODO(owner).
2. Pick the next free ADR number: highest `NNNN` in the `docs/adr/` index
   plus one, zero-padded to 4 digits (`0001` if the tree does not exist
   yet — create `docs/adr/README.md` as the index in the same change).
3. Draft the ADR with exactly these sections:
   `Status / Date / Context / Decision / Consequences / Alternatives
   considered`. Status starts as `STATUS`.
4. In Context, describe the forces using real evidence: cite the pages,
   `styles.css`, `images/` assets, and the Google Fonts dependency involved.
5. In Decision, state the concrete mechanism: which pages, styles, assets,
   or scripts change — and confirm whether all nine hand-copied
   header/footer blocks change together.
6. In Consequences, include operational follow-through: nine-page walk
   steps, content-fidelity notes (verbatim text, best-effort registry
   attributions), and doc updates the decision requires.
7. In Alternatives, record at least one rejected option with the reason it
   lost. Do not propose architectures the repo has rejected (the static
   no-build setup is deliberate — check existing ADRs first).
8. Add the ADR row to the index in `docs/adr/README.md` and report the
   new file path.
