---
name: project-wrapup-docs
description: Update RemadeHome handoff docs at the end of meaningful work. Use when finishing a coding session, wrapping up a milestone, or when the user asks to summarize progress, refresh `progress.md`, sync `README.md`, or record documentation changes so a new thread can resume quickly.
---

# Project Wrapup Docs

## Overview

Use this skill to leave the repository in a resumable state. The goal is not a full changelog. The goal is to keep the next thread or teammate aligned on what changed, what is now true, and what should happen next.

## Workflow

1. Read `progress.md` and `README.md` first.
2. Inspect the work that was just completed.
3. Update only the docs that materially changed.
4. Keep summaries short, concrete, and resume-friendly.

## Required updates

### `progress.md`

Always update this file after meaningful implementation work.

Required content:
- what was completed
- current project state
- next concrete tasks
- important carry-over notes if they changed

Guidelines:
- keep it brief
- prefer actionable bullets
- replace stale next steps instead of appending noise
- make it readable by a fresh thread in under a minute

### `README.md`

Update only when the confirmed direction changed or the visible starting state changed.

Typical triggers:
- stack changes
- architecture changes
- folder structure changes
- MVP scope changes
- "current status" section becomes stale
- "next priorities" section becomes stale

Do not rewrite the whole README for minor implementation details.

## Conditional updates

Update these only when the work touched them:

- `setup.md` for new install, run, build, or deployment commands
- `docs/project-plan.md` for roadmap or checklist changes
- `docs/room-schema.md` for shared data-contract changes
- `AGENT.MD` when project structure or operating rules changed enough that a new thread would be misled

## Writing standard

- Prefer facts over hype.
- Keep wording compact.
- Do not duplicate the same summary across files unless each file needs it.
- Preserve UTF-8 text.
- Reflect the actual repository state, not the intended future state.

## Wrap-up checklist

- `progress.md` matches the latest work
- `README.md` still reflects the current truth
- affected docs are synced
- next steps are specific enough to start immediately

## Example triggers

- "여기까지 한 거 정리해줘"
- "progress 문서 업데이트해줘"
- "마무리하면서 README도 맞춰줘"
- "다음 스레드에서 이어갈 수 있게 정리해줘"
