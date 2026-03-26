export type Unit = 'cm';

export type ScanSource = 'roomplan' | 'arcore' | 'manual';

export type ProjectStatus = 'captured' | 'edited' | 'recommended';

export type RecommendationTheme = 'efficient' | 'modern' | 'airy';

export type PlacementSource = 'scan' | 'manual' | 'ai';

export type Point2D = {
  xCm: number;
  yCm: number;
};

export type Dimensions3D = {
  widthCm: number;
  depthCm: number;
  heightCm?: number;
};

export type RoomProject = {
  id: string;
  name: string;
  unit: Unit;
  scanSource: ScanSource;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  rooms: Room[];
  recommendations: LayoutRecommendation[];
};

export type Room = {
  id: string;
  name: string;
  ceilingHeightCm?: number;
  walls: WallSegment[];
  openings: Opening[];
  furniture: FurnitureItem[];
};

export type WallSegment = {
  id: string;
  start: Point2D;
  end: Point2D;
  thicknessCm?: number;
  isDetected: boolean;
};

export type Opening = {
  id: string;
  type: 'door' | 'window';
  wallId: string;
  offsetCm: number;
  widthCm: number;
  heightCm?: number;
  swingDirection?: 'left' | 'right' | 'none';
  isDetected: boolean;
};

export type FurnitureItem = {
  id: string;
  kind: string;
  label: string;
  dimensions: Dimensions3D;
  center: Point2D;
  rotationDeg: number;
  placementSource: PlacementSource;
  isEditable: boolean;
};

export type LayoutRecommendation = {
  id: string;
  theme: RecommendationTheme;
  summary: string;
  score: number;
  furniture: FurnitureItem[];
};
