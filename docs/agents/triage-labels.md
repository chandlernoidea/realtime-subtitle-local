# Triage Labels

The skills speak in terms of five canonical triage roles. This file maps those roles to the actual label strings used in this repo's issue tracker.

| Canonical role | Label in our tracker | Meaning                                  |
| -------------- | -------------------- | ---------------------------------------- |
| `needs-triage` | `needs-triage`       | Maintainer needs to evaluate this issue  |
| `needs-info`   | `needs-info`         | Waiting on reporter for more information |
| `ready-for-agent` | `ready-for-agent` | Fully specified, ready for an AFK agent  |
| `ready-for-human` | `ready-for-human` | Requires human implementation            |
| `wontfix`      | `wontfix`            | Will not be actioned                     |

When a skill mentions a role (e.g. "apply the AFK-ready triage label"), use the corresponding label string from this table.

The two category roles the `/triage` skill also applies are `bug` and `enhancement`.

## Wayfinder labels

These are a separate vocabulary, used only by `/wayfinder`. A map and its tickets carry a `wayfinder:*` label and never a triage label — they are decisions, not implementation work.

| Label             | Meaning                                              |
| ----------------- | ---------------------------------------------------- |
| `wayfinder:map`   | The map: one issue holding Notes / Decisions / Fog    |
| `wayfinder:research` | Ticket: gather evidence and report back            |
| `wayfinder:prototype` | Ticket: build a throwaway to answer a question     |
| `wayfinder:grilling` | Ticket: interrogate the user to settle a decision   |
| `wayfinder:task`  | Ticket: concrete piece of work that needs doing       |

Edit the "Label in our tracker" column to match whatever vocabulary you actually use.

## Creating these labels

These are provisioned on the writable fork `chandlernoidea/realtime-subtitle-local` (see `issue-tracker.md` for the remote layout). Re-run any of them if a label is ever lost; `wontfix` already exists on the fork and is not re-created here.

```bash
gh label create needs-triage      --color fbca04 --description "Maintainer needs to evaluate this issue"
gh label create needs-info        --color d4c5f9 --description "Waiting on reporter for more information"
gh label create ready-for-agent   --color 0e8a16 --description "Fully specified, ready for an AFK agent"
gh label create ready-for-human   --color 1d76db --description "Requires human implementation"
gh label create wayfinder:map      --color 5319e7 --description "Wayfinder map: Notes / Decisions / Fog"
gh label create wayfinder:research --color 0075ca --description "Wayfinder ticket: research"
gh label create wayfinder:prototype --color c5def5 --description "Wayfinder ticket: prototype"
gh label create wayfinder:grilling --color e99695 --description "Wayfinder ticket: grilling"
gh label create wayfinder:task     --color c2e0c6 --description "Wayfinder ticket: concrete task"
```

Verify with `gh label list --limit 100`.