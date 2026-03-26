# RemadeHome Room Schema

Use this schema as the contract between capture, editor, AI recommendation, and 3D rendering.

## Conventions

- Use meters for all distances and dimensions.
- Use `x` and `z` for the floor plane.
- Use `y` only inside size objects for vertical height.
- Use clockwise `rotation_deg` on the floor plane.
- Use stable string IDs so user edits can survive re-imports.
- Keep `confidence` in the range `0.0` to `1.0`.
- Set `needs_review` to `true` when the item was inferred or is only partially trusted.

## Top-level shape

```json
{
  "version": "1.0",
  "units": "m",
  "capture": {},
  "room": {},
  "walls": [],
  "furniture": [],
  "annotations": []
}
```

## Capture object

```json
{
  "primary_source": "roomplan",
  "sources": ["roomplan", "manual-edit"],
  "geometry_confidence": 0.96,
  "object_confidence": 0.72,
  "scale_confidence": 0.98,
  "needs_review": false
}
```

Required fields:

- `primary_source`: One of `single-photo`, `multi-photo`, `roomplan`, `arcore-depth`, `manual-edit`, `merged`.
- `sources`: Array of one or more source tags.
- `geometry_confidence`: Confidence for walls, bounds, and openings.
- `object_confidence`: Confidence for furniture detection and labels.
- `scale_confidence`: Confidence for dimensions.
- `needs_review`: Global review flag for the imported scene.

## Room object

```json
{
  "id": "living-room",
  "label": "Living Room",
  "ceiling_height_m": 2.6,
  "bounds": {
    "min_x": 0.0,
    "min_z": 0.0,
    "max_x": 4.2,
    "max_z": 3.4
  }
}
```

Required fields:

- `id`: Stable room identifier.
- `bounds`: Minimum and maximum normalized floor coordinates.

Optional fields:

- `label`
- `ceiling_height_m`

## Wall object

```json
{
  "id": "wall-north",
  "source": "roomplan",
  "start": { "x": 0.0, "z": 0.0 },
  "end": { "x": 4.2, "z": 0.0 },
  "height_m": 2.6,
  "thickness_m": 0.12,
  "confidence": 0.99,
  "needs_review": false,
  "openings": []
}
```

Required fields:

- `id`
- `source`
- `start`
- `end`
- `height_m`
- `thickness_m`
- `confidence`
- `needs_review`

Optional fields:

- `openings`

## Opening object

```json
{
  "id": "window-1",
  "type": "window",
  "offset_m": 1.1,
  "width_m": 1.2,
  "height_m": 1.0,
  "bottom_m": 0.9,
  "confidence": 0.95,
  "needs_review": false
}
```

Required fields:

- `id`
- `type`: Usually `door` or `window`
- `offset_m`: Distance from the wall start point
- `width_m`
- `height_m`
- `bottom_m`
- `confidence`
- `needs_review`

## Furniture object

```json
{
  "id": "sofa-1",
  "type": "sofa",
  "label": "Three-seat sofa",
  "source": "manual-edit",
  "position": { "x": 1.7, "z": 2.4 },
  "size_m": { "x": 2.1, "y": 0.9, "z": 0.95 },
  "rotation_deg": 180.0,
  "confidence": 1.0,
  "needs_review": false
}
```

Required fields:

- `id`
- `type`
- `source`
- `position`
- `size_m`
- `rotation_deg`
- `confidence`
- `needs_review`

Optional fields:

- `label`

## Annotation object

```json
{
  "id": "note-1",
  "kind": "warning",
  "message": "TV stand width was inferred from the photo."
}
```

Required fields:

- `id`
- `kind`
- `message`

## Full example

```json
{
  "version": "1.0",
  "units": "m",
  "capture": {
    "primary_source": "roomplan",
    "sources": ["roomplan", "manual-edit"],
    "geometry_confidence": 0.96,
    "object_confidence": 0.72,
    "scale_confidence": 0.98,
    "needs_review": false
  },
  "room": {
    "id": "living-room",
    "label": "Living Room",
    "ceiling_height_m": 2.6,
    "bounds": {
      "min_x": 0.0,
      "min_z": 0.0,
      "max_x": 4.2,
      "max_z": 3.4
    }
  },
  "walls": [
    {
      "id": "wall-north",
      "source": "roomplan",
      "start": { "x": 0.0, "z": 0.0 },
      "end": { "x": 4.2, "z": 0.0 },
      "height_m": 2.6,
      "thickness_m": 0.12,
      "confidence": 0.99,
      "needs_review": false,
      "openings": [
        {
          "id": "window-1",
          "type": "window",
          "offset_m": 1.1,
          "width_m": 1.2,
          "height_m": 1.0,
          "bottom_m": 0.9,
          "confidence": 0.95,
          "needs_review": false
        }
      ]
    },
    {
      "id": "wall-east",
      "source": "roomplan",
      "start": { "x": 4.2, "z": 0.0 },
      "end": { "x": 4.2, "z": 3.4 },
      "height_m": 2.6,
      "thickness_m": 0.12,
      "confidence": 0.99,
      "needs_review": false
    }
  ],
  "furniture": [
    {
      "id": "sofa-1",
      "type": "sofa",
      "label": "Three-seat sofa",
      "source": "manual-edit",
      "position": { "x": 1.7, "z": 2.4 },
      "size_m": { "x": 2.1, "y": 0.9, "z": 0.95 },
      "rotation_deg": 180.0,
      "confidence": 1.0,
      "needs_review": false
    }
  ],
  "annotations": [
    {
      "id": "note-1",
      "kind": "warning",
      "message": "TV stand width was inferred from the photo."
    }
  ]
}
```
