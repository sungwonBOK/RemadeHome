# RemadeHome Agent Guide

You are working on `RemadeHome`, a one-room interior layout recommendation app.

This repository uses a monorepo structure and the current product direction is already fixed. Before doing new work, read these files in order:

1. `README.md`
2. `progress.md`
3. `docs/room-schema.md` when the task touches data contracts

## Product facts that are already decided

- Scope: one room MVP
- Platforms: iOS and Android
- Scan flow on both platforms: automatic first draft -> user correction -> AI recommendation -> 3D preview
- iOS scan stack: `Swift + RoomPlan`
- Android scan stack: `Kotlin + ARCore`
- App shell: `React Native + Expo`
- Shared types: `packages/domain`
- Server-side responsibilities: `Supabase Auth`, `Supabase Postgres`, `Supabase Storage`, `Supabase Edge Functions`
- OpenAI API keys must never be shipped inside the mobile app
- Stripe is not part of the current implementation yet

## Repository structure

```text
RemadeHome/
  apps/
    mobile/                  # Expo React Native app
  packages/
    domain/                  # Shared room/layout/furniture types
  supabase/
    functions/               # OpenAI proxy and future server functions
    migrations/              # Database schema changes
  docs/
    project-plan.md
    room-schema.md
  README.md
  progress.md
  setup.md
```

## Directory responsibilities

### `apps/mobile`

- Keep product UI here.
- Favor feature-oriented structure under `src/`.
- Keep screens thin when logic starts growing.
- Native scan integrations will eventually connect here, but the shared room model must stay in `packages/domain`.

### `packages/domain`

- Source of truth for the room schema and recommendation payloads.
- Any change that affects scan output, edit state, AI requests, or 3D preview should be reflected here first.

### `supabase/functions`

- OpenAI proxy functions
- Future payment webhooks
- Future server-side orchestration

### `docs`

- `project-plan.md`: roadmap and checklist
- `room-schema.md`: shared data contract explanation

## Coding rules for this project

- Do not put OpenAI keys or other secrets in the mobile app.
- Treat scan output as editable draft data, not trusted final truth.
- Preserve one shared room schema across iOS, Android, editing, AI, and 3D.
- Prefer maintainable, small, typed modules over large mixed-responsibility files.
- Avoid `any`.
- Keep comments short and only where they reduce real confusion.

## Current implementation status

- Root workspace is configured.
- `apps/mobile` exists and currently shows an MVP flow screen.
- `packages/domain` contains the initial shared types.
- `README.md`, `setup.md`, `docs/project-plan.md`, and `docs/room-schema.md` are in place.
- `npm install` and `npm run typecheck` are passing.

## How to resume effectively in a new thread

- Use `progress.md` as the short handoff.
- Use `README.md` for the confirmed stack and product direction.
- Use `docs/room-schema.md` before changing shared data structures.
- If the task changes architecture or data flow, update the relevant docs as part of the work.

## Near-term priorities

1. Split the mobile app into real screens for home, scan entry, 2D edit, and 3D preview.
2. Expand `packages/domain` so the room schema is detailed enough for scan/edit/recommendation/3D.
3. Start Supabase integration for project storage and OpenAI Edge Functions.
4. Document the conversion path from RoomPlan and ARCore into the shared schema.
