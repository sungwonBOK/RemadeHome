import { StyleSheet, Text, View } from 'react-native';

import type { RoomProject } from '@remadehome/domain';

import { ScreenShell } from '../components/ScreenShell';
import { SurfaceCard } from '../components/SurfaceCard';
import { colors } from '../theme/tokens';

type ScanScreenProps = {
  project: RoomProject;
};

export function ScanScreen({ project }: ScanScreenProps) {
  return (
    <ScreenShell
      eyebrow="스캔"
      title="자동으로 초안을 만들고, 필요한 부분만 직접 고치면 됩니다."
      description="iOS와 Android 모두 결과를 바로 쓰는 게 아니라 사용자가 수정할 수 있게 설계합니다."
    >
      <PlatformCard
        platform="iOS"
        stack="Swift + RoomPlan"
        points={[
          '자동 인식 품질이 가장 좋음',
          '방 구조와 큰 가구를 빠르게 잡아줌',
          '결과는 그대로 쓰지 않고 수정 가능',
        ]}
        tone="mint"
      />

      <PlatformCard
        platform="Android"
        stack="Kotlin + ARCore"
        points={[
          'AR 보조 측정 기반으로 초안 생성',
          '사용자 수정 비중이 조금 더 큼',
          '최종 구조는 iOS와 같은 형식으로 저장',
        ]}
        tone="sky"
      />

      <SurfaceCard
        title="체크 포인트"
        subtitle="스캔이 끝난 뒤 꼭 보장해야 하는 것들입니다."
        tone="warm"
      >
        <Text style={styles.item}>- 벽 / 문 / 창문 / 가구를 따로 구분</Text>
        <Text style={styles.item}>- 불확실한 결과는 표시</Text>
        <Text style={styles.item}>- 원본 스캔 소스 기록</Text>
        <Text style={styles.item}>- 사용자가 언제든 수정 가능</Text>
      </SurfaceCard>

      <SurfaceCard
        title="현재 샘플"
        subtitle="테스트용 데이터도 이미 스캔 이후 형태로 맞춰져 있습니다."
        tone="lavender"
      >
        <Text style={styles.item}>- 프로젝트 {project.name}</Text>
        <Text style={styles.item}>- 소스 {project.scanSource}</Text>
        <Text style={styles.item}>- 방 수 {project.rooms.length}</Text>
      </SurfaceCard>
    </ScreenShell>
  );
}

function PlatformCard({
  platform,
  stack,
  points,
  tone,
}: {
  platform: string;
  stack: string;
  points: string[];
  tone: 'mint' | 'sky';
}) {
  const toneStyle = {
    mint: colors.mint,
    sky: '#EAF7FF',
  } as const;

  return (
    <View style={[styles.platformCard, { backgroundColor: toneStyle[tone] }]}>
      <Text style={styles.platformTitle}>{platform}</Text>
      <Text style={styles.platformStack}>{stack}</Text>
      {points.map((point) => (
        <Text key={point} style={styles.item}>
          - {point}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  platformCard: {
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 8,
  },
  platformTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  platformStack: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },
  item: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
});
