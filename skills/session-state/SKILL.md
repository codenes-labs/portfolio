---
name: session-state
description: >-
  Read and update the project state.md at the repo root so any session or LLM
  can resume. Use at the start of work and after substantial changes.
---

# Session state

1. **Start:** read `/state.md` (repo root) before changing code or copy.
2. **During:** if a decision is made (brand, scope, “don’t do X”), note it.
3. **End of substantial work:** update `state.md`:
   - date
   - where we stopped
   - what shipped
   - decisions
   - next steps (priority)
   - blockers owned by Wesley
4. Do not delete history of important decisions; shorten old “feito” if it gets long.
5. This file is tool-agnostic. Cursor, another IDE, or another model must be able to continue from `state.md` + `PROMPT.md`.
