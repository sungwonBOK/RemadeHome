import type { FurnitureItem, Point2D, Room, WallSegment } from '@remadehome/domain';

type Bounds = {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
};

function getPointsFromWalls(walls: WallSegment[]): Point2D[] {
  return walls.flatMap((wall) => [wall.start, wall.end]);
}

export function getRoomBounds(room: Room): Bounds {
  const points = getPointsFromWalls(room.walls);
  const xs = points.map((point) => point.xCm);
  const ys = points.map((point) => point.yCm);

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(maxX - minX, 1),
    height: Math.max(maxY - minY, 1),
  };
}

export function wallLengthCm(wall: WallSegment) {
  const dx = wall.end.xCm - wall.start.xCm;
  const dy = wall.end.yCm - wall.start.yCm;

  return Math.round(Math.sqrt(dx * dx + dy * dy));
}

export function getFurnitureFootprint(item: FurnitureItem) {
  return {
    width: item.dimensions.widthCm,
    height: item.dimensions.depthCm,
  };
}
