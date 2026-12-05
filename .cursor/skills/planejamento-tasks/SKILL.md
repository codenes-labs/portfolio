---
name: planejamento-tasks
description: >-
  Plan Codenes work as sequential one-at-a-time tasks. Every task must follow
  test-first, implement, refactor, run tests, security leak check, then clean
  code. Use when breaking PROMPT.md/state.md into tasks, generating a task
  list, or starting the next unfinished task.
---

# Planejamento de tasks — Codenes

Use this skill whenever you **plan**, **split**, or **start** work from `PROMPT.md` / `state.md`.

Brand: **Codenes** · **codenes.com.br**. Never **Codeness** or **codeness.com.br**.

The site is largely **frontend** (Next App Router + typed `content/`). Add **domain/delivery** (the “back-end” of this repo) only when a task needs a pure rule, metadata, or HTTP adapter. No circular `spec` ↔ `domain`.

## Mandatory flow — every task, in this order

Do not skip a letter. Do not implement before (a). Do not mark the task done before (d)(e)(f).

**(a) Test first**  
Write **at least one unit test** of the function **or** of the screen contract (pure helper, content invariant, or render-agnostic spec) **before** production logic. Place it in `spec/`. Red first.

**(b) Implement**  
Smallest change that makes (a) pass. Content in `content/pt.ts` + `content/en.ts`; rules in `domain/`; Next adapters in `delivery/` / `app/`.

**(c) Refactor**  
Same behavior, clearer names, one responsibility per module. No drive-by rewrites of unrelated files.

**(d) Run tests**  
`npm test` green. If the task touches routes or types, `npm run build` as well.

**(e) Security check (required)**  
This project is vibe-coded: **no leak of sensitive data**. Add or extend **at least one** defensive test (not an exploit, not a PoC, not attack steps):

- public content only exposes intended contact fields
- secrets / `.env` never asserted as shipped in client content
- brand/domain typos that would phish or mislead (`codeness.com.br`) never appear
- forms only send fields we defined (`mailto` body)
- unpublished projects / resume stay off public nav unless flagged

If the task has no new surface, still run the existing leak specs and record that in the task notes.

**(f) Clean code**  
Consistent with SDD, English identifiers, bilingual copy only in `content/`, no leftover `console.log`, no unused exports, tests cover the new behavior.

## How to write a task (template)

Each planned task must include all of:

```markdown
### Task N — <short title>
- **Do:** one outcome, one sitting.
- **Depends on:** Task N-1 done (or none).
- **Test first (a):** file + what it asserts.
- **Implement (b):** files likely touched.
- **Security (e):** which leak/invariant to test.
- **Clean code (f):** done when …
- **Done when:** `npm test` green + (e) spec exists + UI check if visible.
```

Rules:

- **Sequential:** the user does **one** task, finishes it, then takes the next. Do not start Task N+1 in the same pass unless they ask.
- **Frontend first** unless a domain rule must exist before the UI can be honest (copy types, SEO spec, leak guards).
- Never invent **faturamento** / conversion metrics. Tests may allow `[preencha]` or `published: false`.
- After a finished task: update `state.md` (current task number + next).

## When generating a new list

1. Read `PROMPT.md` and `state.md`.
2. Drop tasks that are already done (see `state.md`).
3. Prefer small vertical slices (copy + test, then UI).
4. Output numbered one-liners plus the full template for **only the next** task if the user will execute now.

## Do not

- Plan “big bang” refactors.
- Write offensive pentest payloads or exploit steps.
- Use Codeness / `codeness.com.br`.
- Commit unless the user asks.
