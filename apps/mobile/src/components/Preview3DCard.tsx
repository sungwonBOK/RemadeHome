import { StyleSheet, Text, View } from 'react-native';

import type { FurnitureItem } from '@remadehome/domain';

import { colors } from '../theme/tokens';

type Preview3DCardProps = {
  furniture: FurnitureItem[];
};

const colorMap: Record<string, string> = {
  bed: '#FFB84D',
  desk: '#7CC7F7',
  sofa: '#2EC4B6',
};

export function Preview3DCard({ furniture }: Preview3DCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>3D 미리보기</Text>
      <Text style={styles.subtitle}>실사 느낌보다 배치가 잘 보이도록 단순한 3D로 보여줍니다.</Text>

      <View style={styles.stage}>
        <View style={styles.floor} />
        {furniture.map((item, index) => {
          const baseColor = colorMap[item.kind] ?? colors.accent;
          const width = Math.max(48, item.dimensions.widthCm * 0.16);
          const depth = Math.max(26, item.dimensions.depthCm * 0.1);
          const height = Math.max(24, (item.dimensions.heightCm ?? 70) * 0.18);

          return (
            <View
              key={item.id}
              style={[
                styles.block,
                {
                  backgroundColor: baseColor,
                  width,
                  height,
                  bottom: 35 + index * 26,
                  left: 34 + index * 52,
                  shadowColor: baseColor,
                  transform: [{ skewX: '-18deg' }],
                },
              ]}
            >
              <View style={[styles.topFace, { width, backgroundColor: baseColor }]} />
              <View style={[styles.sideFace, { height: depth, backgroundColor: `${baseColor}CC` }]} />
              <Text style={styles.blockLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF4E9',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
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
  stage: {
    height: 250,
    borderRadius: 20,
    backgroundColor: '#FFF9F4',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  floor: {
    position: 'absolute',
    left: 28,
    right: 24,
    bottom: 16,
    height: 120,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E3C6AF',
    backgroundColor: '#FFE9D6',
    transform: [{ skewX: '-18deg' }],
  },
  block: {
    position: 'absolute',
    borderRadius: 8,
    justifyContent: 'flex-end',
    padding: 8,
  },
  topFace: {
    position: 'absolute',
    top: -12,
    left: 6,
    height: 14,
    borderRadius: 8,
    opacity: 0.85,
    transform: [{ skewX: '36deg' }],
  },
  sideFace: {
    position: 'absolute',
    right: -11,
    bottom: 2,
    width: 14,
    borderRadius: 6,
    opacity: 0.85,
    transform: [{ skewY: '36deg' }],
  },
  blockLabel: {
    color: '#202632',
    fontSize: 10,
    fontWeight: '800',
  },
});
