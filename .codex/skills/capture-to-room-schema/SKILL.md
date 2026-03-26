---
name: capture-to-room-schema
description: Normalize room geometry, openings, furniture positions, and capture metadata for the RemadeHome app. Use when working on photo-based room extraction, multi-photo merges, iOS RoomPlan import, Android ARCore depth import, manual edit merges, floor-plan generation, or any feature that needs a canonical room JSON shared by capture, editing, AI recommendation, and 3D rendering.
---

# Capture To Room Schema

Normalize every capture path into one canonical RemadeHome room JSON document. Use this skill before writing parsing logic, persistence models, editor state, prompt payloads, or 3D scene conversion code.

## Quick start

1. Identify the incoming source: `single-photo`, `multi-photo`, `roomplan`, `arcore-depth`, or `manual-edit`.
2. Read `references/normalization-workflow.md` for source-specific rules and conflict resolution.
3. Read `references/room-schema.md` for the canonical schema and coordinate conventions.
4. Convert the input into the canonical schema without discarding provenance or confidence.
5. Run `py -3 scripts/validate_room_schema.py <room-json-path>` before using the result in app code, prompts, or tests.

## Core rules

- Use meters for every distance.
- Use `x` and `z` on the floor plane and `y` for vertical size.
- Preserve `source`, `confidence`, and `needs_review` on inferred walls, openings, and furniture.
- Prefer measured geometry over inferred geometry.
- Prefer keeping uncertain items with review flags over silently deleting them.
- Merge manual edits as the latest truth for edited fields.
- Do not invent exact dimensions from a single photo. Emit lower confidence and set `needs_review: true` instead.
- Keep the schema stable across capture modes. Add optional fields before changing required fields.

## Workflow

1. Detect the capture mode and decide whether the result is geometry-first (`roomplan`, `arcore-depth`) or inference-first (`single-photo`, `multi-photo`).
2. Normalize coordinates, units, and rotations into the canonical conventions.
3. Populate the room bounds and walls before placing furniture.
4. Preserve openings, furniture, and notes even when confidence is low if the user can fix them later.
5. Merge manual edits after the capture import step, not before.
6. Validate the final JSON with `scripts/validate_room_schema.py`.
7. Hand the validated document to editor, renderer, or AI recommendation code.

## Source-specific guidance

- For `single-photo`, estimate only what the image truly supports. Prefer a rough room envelope, furniture candidates, and strong review flags.
- For `multi-photo`, merge viewpoints conservatively. Prefer consistent walls and discard duplicate furniture detections.
- For `roomplan`, treat wall geometry and openings as the strongest geometry input. Map RoomPlan categories into the canonical schema instead of mirroring Apple-specific structures.
- For `arcore-depth`, trust planes and room envelope more than semantic object labels unless another model confirms them.
- For `manual-edit`, preserve user edits even when they conflict with a low-confidence capture result.

## Reference map

- Read `references/room-schema.md` for the canonical JSON contract.
- Read `references/normalization-workflow.md` for per-source mapping, merge policy, and pitfalls.

## Validation

- Use `py -3 scripts/validate_room_schema.py <file>` for schema checks.
- Use `py -3 scripts/validate_room_schema.py --self-test` after changing the validator.
- Treat validation failures as blocking for shared data contracts.
- Treat warnings as review items, not silent ignore cases.

## Example requests

- "Turn this RoomPlan export into the RemadeHome room schema."
- "Merge three room photos and produce one editable room JSON."
- "Normalize ARCore depth output before sending it to the 3D viewer."
- "Update the room schema so manual furniture edits survive a re-scan."
