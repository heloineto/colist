## Global

- ALWAYS be extremely concise. Sacrifice grammar for the sake of concision

## Programming

- Before opening or reviewing a PR, check the diff against [`CODING_STANDARDS.md`](CODING_STANDARDS.md)
- ALWAYS run `bun run lint` after making changes

## Production

- Infra, host and database queries: `heloineto/iac` (local clone: `~/programming/iac`). Start at its `CLAUDE.md`

## Agent skills

### Issue tracker

Issues live as local markdown under `.scratch/<effort>/`, one named directory per effort. See `docs/agents/issue-tracker.md`.

### Triage labels

Default canonical labels (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root, created lazily. See `docs/agents/domain.md`.
