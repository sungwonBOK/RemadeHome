import { StyleSheet, Text, View } from 'react-native';

import type { FurnitureItem, Room } from '@remadehome/domain';

import { colors } from '../theme/tokens';
import { getFurnitureFootprint, getRoomBounds } from '../utils/room-geometry';

type RoomPlanCardProps = {
  room: Room;
  title: string;
  subtitle: string;
  furniture?: FurnitureItem[];
};

const CANVAS = 240;
const PADDING = 18;

export function RoomPlanCard({ room, title, subtitle, furniture }: RoomPlanCardProps) {
  const bounds = getRoomBounds(room);
  const drawableWidth = CANVAS - PADDING * 2;
  const drawableHeight = CANVAS - PADDING * 2;
  const scale = Math.min(drawableWidth / bounds.width, drawableHeight / bounds.height);
  const visibleFurniture = furniture ?? room.furniture;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <View style={styles.canvas}>
        <View
          style={[
            styles.roomOutline,
            {
              left: PADDING,
              top: PADDING,
              width: bounds.width * scale,
              height: bounds.height * scale,
            },
          ]}
        />

        {room.openings.map((opening) => {
          const wall = room.walls.find((item) => item.id === opening.wallId);

          if (!wall) {
            return null;
          }

          const isHorizontal = wall.start.yCm === wall.end.yCm;
          const openingLeft = isHorizontal
            ? PADDING + (Math.min(wall.start.xCm, wall.end.xCm) - bounds.minX + opening.offsetCm) * scale
            : PADDING + (wall.start.xCm - bounds.minX) * scale - 3;
          const openingTop = isHorizontal
            ? PADDING + (wall.start.yCm - bounds.minY) * scale - 3
            : PADDING + (Math.min(wall.start.yCm, wall.end.yCm) - bounds.minY + opening.offsetCm) * scale;

          return (
            <View
              key={opening.id}
              style={[
                styles.opening,
                isHorizontal
                  ? {
                      left: openingLeft,
                      top: openingTop,
                      width: opening.widthCm * scale,
                      height: 6,
                    }
                  : {
                      left: openingLeft,
                      top: openingTop,
                      width: 6,
                      height: opening.widthCm * scale,
                    },
              ]}
            />
          );
        })}

        {visibleFurniture.map((item) => {
          const footprint = getFurnitureFootprint(item);

          return (
            <View
              key={item.id}
              style={[
                styles.furniture,
                {
                  left: PADDING + (item.center.xCm - bounds.minX - footprint.width / 2) * scale,
                  top: PADDING + (item.center.yCm - bounds.minY - footprint.height / 2) * scale,
                  width: footprint.width * scale,
                  height: footprint.height * scale,
                },
              ]}
            >
              <Text style={styles.furnitureLabel}>{item.kind}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  canvas: {
    marginTop: 6,
    height: CANVAS,
    borderRadius: 20,
    backgroundColor: '#FFF8F2',
    borderWidth: 1,
    borderColor: '#E9CDBA',
    overflow: 'hidden',
  },
  roomOutline: {
    position: 'absolute',
    borderWidth: 3,
    borderColor: '#3A4252',
    borderRadius: 8,
  },
  opening: {
    position: 'absolute',
    borderRadius: 999,
    backgroundColor: colors.accentStrong,
  },
  furniture: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: 'rgba(255, 122, 89, 0.18)',
    borderWidth: 1,
    borderColor: colors.accent,
  },
  furnitureLabel: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});
