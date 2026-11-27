# realtime-subtitle

Instructions for AI agents working in this repo.

Test-running rules (interpreter, `python -m pytest`, no `.venv\Scripts\...` binaries) live in [`.agents/AGENTS.md`](.agents/AGENTS.md). Read that file too before running the test suite.

## Agent skills

### Issue tracker

Issues live in this fork's GitHub Issues (`chandlernoidea/realtime-subtitle-local`), driven by the `gh` CLI; upstream's own issues stay on `febilly/realtime-subtitle`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five canonical triage roles keep their default label strings. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` at the repo root plus `docs/adr/`. See `docs/agents/domain.md`.