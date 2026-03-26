# Normalization Workflow

Use this workflow to convert every capture path into the RemadeHome room schema.

## Source priority

Use this precedence when two sources disagree about the same field:

1. `manual-edit`
2. `roomplan`
3. `arcore-depth`
4. `multi-photo`
5. `single-photo`

Prefer stronger geometry. Preserve weaker evidence as notes or low-confidence items instead of silently overwriting useful context.

## Import steps

1. Parse the raw source payload.
2. Convert every length into meters.
3. Normalize coordinates into the floor plane with `x` and `z`.
4. Build `room.bounds`.
5. Build `walls` and `openings`.
6. Build `furniture`.
7. Attach `confidence`, `needs_review`, and `source`.
8. Merge user edits last.
9. Run `scripts/validate_room_schema.py`.

## Capture-mode rules

### `single-photo`

- Treat this mode as approximate.
- Infer room bounds only when perspective cues are strong enough.
- Prefer `needs_review: true` on both `capture` and inferred items.
- Avoid claiming exact wall thickness or ceiling height unless another signal supports it.

### `multi-photo`

- Use multiple views to improve wall continuity and furniture placement.
- Merge duplicate furniture detections by spatial overlap and label similarity.
- Keep the best geometry candidate and convert conflicting candidates into annotations.

### `roomplan`

- Use RoomPlan wall geometry and openings as the best default geometry.
- Convert Apple-specific categories into the RemadeHome schema instead of leaking platform-specific types into app code.
- Preserve any items RoomPlan is unsure about by lowering confidence instead of removing them.

### `arcore-depth`

- Use detected planes and depth-derived envelope as geometry candidates.
- Treat semantic furniture labels as lower confidence unless another detector confirms them.
- Expect device variability and preserve review flags when scale quality is uncertain.

### `manual-edit`

- Treat the user-adjusted field as the current truth.
- Preserve the original capture source in the item `source` only when it still explains provenance without hiding the user override.
- Add an annotation when a manual edit intentionally breaks a previous assumption.

## Merge policy

Apply field-level merges with these defaults:

- `room.bounds`: Prefer the highest-priority source with the highest geometry confidence.
- `walls`: Match by nearest segment and orientation before creating a new wall.
- `openings`: Match inside the wall that owns the segment after wall normalization.
- `furniture`: Match by item type plus nearest center point before creating a new item.
- `rotation_deg`: Prefer manual edits. Otherwise prefer the source with the clearest wall alignment.

## Review policy

Set `needs_review: true` when any of these are true:

- The item came from `single-photo`.
- Two sources disagree materially on dimensions or location.
- The item touches or crosses room bounds unexpectedly.
- The label or type is guessed from weak evidence.

## Common pitfalls

- Do not mix centimeters, millimeters, and meters in the same payload.
- Do not switch axis conventions between 2D and 3D code.
- Do not delete low-confidence furniture if the editor could let the user fix it.
- Do not let capture-specific types leak into shared UI or renderer code.
