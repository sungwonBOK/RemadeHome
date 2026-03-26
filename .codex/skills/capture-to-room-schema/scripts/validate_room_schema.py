#!/usr/bin/env python3
"""
Validate RemadeHome room schema JSON files.
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

ALLOWED_SOURCES = {
    "single-photo",
    "multi-photo",
    "roomplan",
    "arcore-depth",
    "manual-edit",
    "merged",
}


def is_number(value):
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def require_keys(obj, keys, path, errors):
    if not isinstance(obj, dict):
        errors.append(f"{path} must be an object.")
        return False
    missing = [key for key in keys if key not in obj]
    for key in missing:
        errors.append(f"{path}.{key} is required.")
    return not missing


def validate_confidence(value, path, errors):
    if not is_number(value) or not 0.0 <= float(value) <= 1.0:
        errors.append(f"{path} must be a finite number between 0.0 and 1.0.")


def validate_point(point, path, errors):
    if not require_keys(point, ("x", "z"), path, errors):
        return
    for axis in ("x", "z"):
        if not is_number(point[axis]):
            errors.append(f"{path}.{axis} must be a finite number.")


def validate_size(size_obj, path, errors):
    if not require_keys(size_obj, ("x", "y", "z"), path, errors):
        return
    for axis in ("x", "y", "z"):
        if not is_number(size_obj[axis]) or float(size_obj[axis]) <= 0:
            errors.append(f"{path}.{axis} must be a positive number.")


def validate_capture(capture, errors):
    required = (
        "primary_source",
        "sources",
        "geometry_confidence",
        "object_confidence",
        "scale_confidence",
        "needs_review",
    )
    if not require_keys(capture, required, "capture", errors):
        return

    primary_source = capture["primary_source"]
    if primary_source not in ALLOWED_SOURCES:
        errors.append("capture.primary_source must be a supported source tag.")

    sources = capture["sources"]
    if not isinstance(sources, list) or not sources:
        errors.append("capture.sources must be a non-empty array.")
    else:
        for index, source in enumerate(sources):
            if source not in ALLOWED_SOURCES:
                errors.append(f"capture.sources[{index}] must be a supported source tag.")
        if primary_source in ALLOWED_SOURCES and primary_source not in sources:
            errors.append("capture.primary_source must also appear in capture.sources.")

    validate_confidence(capture["geometry_confidence"], "capture.geometry_confidence", errors)
    validate_confidence(capture["object_confidence"], "capture.object_confidence", errors)
    validate_confidence(capture["scale_confidence"], "capture.scale_confidence", errors)

    if not isinstance(capture["needs_review"], bool):
        errors.append("capture.needs_review must be a boolean.")


def validate_room(room, errors):
    if not require_keys(room, ("id", "bounds"), "room", errors):
        return
    if not isinstance(room["id"], str) or not room["id"].strip():
        errors.append("room.id must be a non-empty string.")

    if "label" in room and not isinstance(room["label"], str):
        errors.append("room.label must be a string when present.")

    if "ceiling_height_m" in room:
        if not is_number(room["ceiling_height_m"]) or float(room["ceiling_height_m"]) <= 0:
            errors.append("room.ceiling_height_m must be a positive number when present.")

    bounds = room["bounds"]
    if require_keys(bounds, ("min_x", "min_z", "max_x", "max_z"), "room.bounds", errors):
        for key in ("min_x", "min_z", "max_x", "max_z"):
            if not is_number(bounds[key]):
                errors.append(f"room.bounds.{key} must be a finite number.")
        if all(is_number(bounds[key]) for key in ("min_x", "min_z", "max_x", "max_z")):
            if float(bounds["min_x"]) >= float(bounds["max_x"]):
                errors.append("room.bounds.min_x must be smaller than room.bounds.max_x.")
            if float(bounds["min_z"]) >= float(bounds["max_z"]):
                errors.append("room.bounds.min_z must be smaller than room.bounds.max_z.")


def validate_opening(opening, wall_path, errors, seen_ids):
    path = f"{wall_path}.openings[{opening.get('_index', '?')}]"
    required = ("id", "type", "offset_m", "width_m", "height_m", "bottom_m", "confidence", "needs_review")
    if not require_keys(opening, required, path, errors):
        return

    opening_id = opening["id"]
    if not isinstance(opening_id, str) or not opening_id.strip():
        errors.append(f"{path}.id must be a non-empty string.")
    elif opening_id in seen_ids:
        errors.append(f"Duplicate opening id: {opening_id}")
    else:
        seen_ids.add(opening_id)

    if not isinstance(opening["type"], str) or not opening["type"].strip():
        errors.append(f"{path}.type must be a non-empty string.")

    for field in ("offset_m", "width_m", "height_m", "bottom_m"):
        if not is_number(opening[field]) or float(opening[field]) < 0:
            errors.append(f"{path}.{field} must be a non-negative number.")

    validate_confidence(opening["confidence"], f"{path}.confidence", errors)

    if not isinstance(opening["needs_review"], bool):
        errors.append(f"{path}.needs_review must be a boolean.")


def validate_walls(walls, errors):
    if not isinstance(walls, list) or not walls:
        errors.append("walls must be a non-empty array.")
        return

    wall_ids = set()
    opening_ids = set()

    for index, wall in enumerate(walls):
        path = f"walls[{index}]"
        required = ("id", "source", "start", "end", "height_m", "thickness_m", "confidence", "needs_review")
        if not require_keys(wall, required, path, errors):
            continue

        wall_id = wall["id"]
        if not isinstance(wall_id, str) or not wall_id.strip():
            errors.append(f"{path}.id must be a non-empty string.")
        elif wall_id in wall_ids:
            errors.append(f"Duplicate wall id: {wall_id}")
        else:
            wall_ids.add(wall_id)

        if wall["source"] not in ALLOWED_SOURCES:
            errors.append(f"{path}.source must be a supported source tag.")

        validate_point(wall["start"], f"{path}.start", errors)
        validate_point(wall["end"], f"{path}.end", errors)

        if not is_number(wall["height_m"]) or float(wall["height_m"]) <= 0:
            errors.append(f"{path}.height_m must be a positive number.")
        if not is_number(wall["thickness_m"]) or float(wall["thickness_m"]) <= 0:
            errors.append(f"{path}.thickness_m must be a positive number.")
        validate_confidence(wall["confidence"], f"{path}.confidence", errors)

        if not isinstance(wall["needs_review"], bool):
            errors.append(f"{path}.needs_review must be a boolean.")

        if isinstance(wall.get("start"), dict) and isinstance(wall.get("end"), dict):
            if all(is_number(wall["start"].get(axis)) for axis in ("x", "z")) and all(
                is_number(wall["end"].get(axis)) for axis in ("x", "z")
            ):
                length = math.dist(
                    (float(wall["start"]["x"]), float(wall["start"]["z"])),
                    (float(wall["end"]["x"]), float(wall["end"]["z"])),
                )
                if length <= 0:
                    errors.append(f"{path} must have a non-zero length.")

        openings = wall.get("openings", [])
        if openings is None:
            continue
        if not isinstance(openings, list):
            errors.append(f"{path}.openings must be an array when present.")
            continue
        for opening_index, opening in enumerate(openings):
            if not isinstance(opening, dict):
                errors.append(f"{path}.openings[{opening_index}] must be an object.")
                continue
            opening = dict(opening)
            opening["_index"] = opening_index
            validate_opening(opening, path, errors, opening_ids)


def validate_furniture(furniture, room_bounds, errors, warnings):
    if not isinstance(furniture, list):
        errors.append("furniture must be an array.")
        return

    item_ids = set()

    for index, item in enumerate(furniture):
        path = f"furniture[{index}]"
        required = ("id", "type", "source", "position", "size_m", "rotation_deg", "confidence", "needs_review")
        if not require_keys(item, required, path, errors):
            continue

        item_id = item["id"]
        if not isinstance(item_id, str) or not item_id.strip():
            errors.append(f"{path}.id must be a non-empty string.")
        elif item_id in item_ids:
            errors.append(f"Duplicate furniture id: {item_id}")
        else:
            item_ids.add(item_id)

        for field in ("type", "source"):
            if not isinstance(item[field], str) or not item[field].strip():
                errors.append(f"{path}.{field} must be a non-empty string.")
        if item["source"] not in ALLOWED_SOURCES:
            errors.append(f"{path}.source must be a supported source tag.")

        validate_point(item["position"], f"{path}.position", errors)
        validate_size(item["size_m"], f"{path}.size_m", errors)

        if not is_number(item["rotation_deg"]):
            errors.append(f"{path}.rotation_deg must be a finite number.")
        validate_confidence(item["confidence"], f"{path}.confidence", errors)

        if not isinstance(item["needs_review"], bool):
            errors.append(f"{path}.needs_review must be a boolean.")

        if room_bounds and isinstance(item.get("position"), dict):
            x = item["position"].get("x")
            z = item["position"].get("z")
            if is_number(x) and is_number(z):
                if not (
                    float(room_bounds["min_x"]) <= float(x) <= float(room_bounds["max_x"])
                    and float(room_bounds["min_z"]) <= float(z) <= float(room_bounds["max_z"])
                ):
                    warnings.append(f"{path} lies outside room.bounds.")


def validate_annotations(annotations, errors):
    if not isinstance(annotations, list):
        errors.append("annotations must be an array.")
        return

    note_ids = set()
    for index, annotation in enumerate(annotations):
        path = f"annotations[{index}]"
        if not require_keys(annotation, ("id", "kind", "message"), path, errors):
            continue

        note_id = annotation["id"]
        if not isinstance(note_id, str) or not note_id.strip():
            errors.append(f"{path}.id must be a non-empty string.")
        elif note_id in note_ids:
            errors.append(f"Duplicate annotation id: {note_id}")
        else:
            note_ids.add(note_id)

        for field in ("kind", "message"):
            if not isinstance(annotation[field], str) or not annotation[field].strip():
                errors.append(f"{path}.{field} must be a non-empty string.")


def validate_room_schema(data):
    errors = []
    warnings = []

    if not isinstance(data, dict):
        return ["Top-level JSON must be an object."], warnings

    required = ("version", "units", "capture", "room", "walls", "furniture", "annotations")
    require_keys(data, required, "root", errors)

    if "version" in data and (not isinstance(data["version"], str) or not data["version"].strip()):
        errors.append("version must be a non-empty string.")
    if "units" in data and data["units"] != "m":
        errors.append("units must be 'm'.")

    if isinstance(data.get("capture"), dict):
        validate_capture(data["capture"], errors)
    elif "capture" in data:
        errors.append("capture must be an object.")

    room_bounds = None
    if isinstance(data.get("room"), dict):
        validate_room(data["room"], errors)
        room_bounds = data["room"].get("bounds") if isinstance(data["room"].get("bounds"), dict) else None
    elif "room" in data:
        errors.append("room must be an object.")

    if "walls" in data:
        validate_walls(data["walls"], errors)
    if "furniture" in data:
        validate_furniture(data["furniture"], room_bounds, errors, warnings)
    if "annotations" in data:
        validate_annotations(data["annotations"], errors)

    capture = data.get("capture")
    if isinstance(capture, dict):
        if capture.get("primary_source") == "single-photo" and capture.get("needs_review") is False:
            warnings.append("capture.needs_review is false even though primary_source is single-photo.")

    return errors, warnings


def build_sample_room():
    return {
        "version": "1.0",
        "units": "m",
        "capture": {
            "primary_source": "roomplan",
            "sources": ["roomplan", "manual-edit"],
            "geometry_confidence": 0.96,
            "object_confidence": 0.72,
            "scale_confidence": 0.98,
            "needs_review": False,
        },
        "room": {
            "id": "living-room",
            "label": "Living Room",
            "ceiling_height_m": 2.6,
            "bounds": {
                "min_x": 0.0,
                "min_z": 0.0,
                "max_x": 4.2,
                "max_z": 3.4,
            },
        },
        "walls": [
            {
                "id": "wall-north",
                "source": "roomplan",
                "start": {"x": 0.0, "z": 0.0},
                "end": {"x": 4.2, "z": 0.0},
                "height_m": 2.6,
                "thickness_m": 0.12,
                "confidence": 0.99,
                "needs_review": False,
                "openings": [
                    {
                        "id": "window-1",
                        "type": "window",
                        "offset_m": 1.1,
                        "width_m": 1.2,
                        "height_m": 1.0,
                        "bottom_m": 0.9,
                        "confidence": 0.95,
                        "needs_review": False,
                    }
                ],
            }
        ],
        "furniture": [
            {
                "id": "sofa-1",
                "type": "sofa",
                "label": "Three-seat sofa",
                "source": "manual-edit",
                "position": {"x": 1.7, "z": 2.4},
                "size_m": {"x": 2.1, "y": 0.9, "z": 0.95},
                "rotation_deg": 180.0,
                "confidence": 1.0,
                "needs_review": False,
            }
        ],
        "annotations": [
            {
                "id": "note-1",
                "kind": "warning",
                "message": "TV stand width was inferred from the photo.",
            }
        ],
    }


def parse_args():
    parser = argparse.ArgumentParser(description="Validate RemadeHome room schema JSON files.")
    parser.add_argument("path", nargs="?", help="Path to a room JSON file.")
    parser.add_argument("--self-test", action="store_true", help="Run the built-in validator sample.")
    return parser.parse_args()


def main():
    args = parse_args()

    if args.self_test:
        data = build_sample_room()
        errors, warnings = validate_room_schema(data)
        if errors:
            print("Self-test failed:")
            for error in errors:
                print(f"- {error}")
            return 1
        print("Self-test passed.")
        for warning in warnings:
            print(f"Warning: {warning}")
        return 0

    if not args.path:
        print("Provide a JSON file path or use --self-test.")
        return 1

    path = Path(args.path)
    if not path.exists():
        print(f"File not found: {path}")
        return 1

    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"Invalid JSON: {exc}")
        return 1

    errors, warnings = validate_room_schema(data)
    if errors:
        print("Validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Validation passed.")
    if warnings:
        print("Warnings:")
        for warning in warnings:
            print(f"- {warning}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
