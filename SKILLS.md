# SKILLS.md — cynthia-and-nicko-wedding skills system index

Multi-page static replica of Cynthia & Nicko's The Knot wedding website (Friday, August 29, 2025, The View at Bluemont, VA — an archive copy; the wedding has taken place). Nine hand-written pages sharing one `styles.css`; all assets local except Cormorant Garamond via Google Fonts. No backend, no database, no form submission.
Start here, then read the rules in `.skills/rules/` before editing.
Think of this file as the table of contents: the entry point to
everything an agent needs for this repo.

## What `.skills/` holds

- [`.skills/config.yaml`](.skills/config.yaml) — system config: project and
  version, inventory of rules/agents/prompts paths, pre-submit gates,
  schedules, and protected paths.
- [`.skills/rules/`](.skills/rules) — always-on working rules (see below).
- [`.skills/agents/`](.skills/agents) — task agents:
  - [code-reviewer](.skills/agents/code-reviewer.md) — review gate
  - [test-generator](.skills/agents/test-generator.md) — test author
  - [refactor-specialist](.skills/agents/refactor-specialist.md) — safe refactors
  - [security-auditor](.skills/agents/security-auditor.md) — security checklist audit
- [`.skills/prompts/`](.skills/prompts) — reusable prompts:
  - [adr-generator](.skills/prompts/adr-generator.prompt.md) — draft a new ADR
  - [bug-analysis](.skills/prompts/bug-analysis.prompt.md) — diagnose a bug
  - [cynthia-and-nicko-wedding](.skills/prompts/skills/cynthia-and-nicko-wedding.md) — project-level skill playbook

## How rules, agents, and prompts are used

- **Rules** apply to every change: follow
  [coding-standards](.skills/rules/coding-standards.md),
  [testing-guidelines](.skills/rules/testing-guidelines.md), and
  [security-rules](.skills/rules/security-rules.md) before editing, and
  re-check the protected paths in `.skills/config.yaml` before submitting.
- **Agents** are picked per task: a header/nav/footer change gets code-reviewer
  (all nine pages must change together); new behavior gets test-generator;
  cleanup gets refactor-specialist; any new external reference gets
  security-auditor. Open the agent file, follow its checklist, and
  report in its output format.
- **Prompts** are copy-in starters for recurring jobs: fill the variables
  at the top of the prompt file, then run its steps in order.

## Exact commands

There is no package.json, no build step, and no test or lint command in
this repo. Local preview only (the sole verification that exists):

```bash
cd /Users/npatron/projects/cynthia-and-nicko-wedding
python3 -m http.server 8000
# open http://localhost:8000/ and visit /, /our-story/, /photos/,
# /wedding-party/, /q-a/, /travel/, /things-to-do/, /registry/, /rsvp/
```

Or curl all nine pages plus `/styles.css` — every one should return 200.

Before submitting any change, walk every nav link on every page and
exercise the photos lightbox, registry filters/sort, and RSVP overlay —
that manual check is the only verification gate this repo has.

## Links

Rules:

- [coding-standards](.skills/rules/coding-standards.md)
- [testing-guidelines](.skills/rules/testing-guidelines.md)
- [security-rules](.skills/rules/security-rules.md)

Agents and prompts:

- [code-reviewer](.skills/agents/code-reviewer.md)
- [test-generator](.skills/agents/test-generator.md)
- [refactor-specialist](.skills/agents/refactor-specialist.md)
- [security-auditor](.skills/agents/security-auditor.md)
- [adr-generator](.skills/prompts/adr-generator.prompt.md)
- [bug-analysis](.skills/prompts/bug-analysis.prompt.md)
- [cynthia-and-nicko-wedding project skill](.skills/prompts/skills/cynthia-and-nicko-wedding.md)

Repo docs:

- [SKILLS.md](SKILLS.md) — this index, read first
- [README.md](README.md) — build notes: structure, asset sources, known differences
- [styles.css](styles.css) — the single shared stylesheet
- `.muse/skills/cynthia-and-nicko-wedding/SKILL.md` — agent working playbook
  (prime source; read alongside this index)
