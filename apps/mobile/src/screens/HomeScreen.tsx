import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { RoomProject } from '@remadehome/domain';

import { ScreenShell } from '../components/ScreenShell';
import { SurfaceCard } from '../components/SurfaceCard';
import { colors } from '../theme/tokens';

type HomeScreenProps = {
  project: RoomProject;
  onNavigate: (screen: 'scan' | 'edit' | 'preview') => void;
};

export function HomeScreen({ project, onNavigate }: HomeScreenProps) {
  const room = project.rooms[0];

  return (
    <ScreenShell
      eyebrow="홈"
      title="방 사진이나 스캔으로 시작해서, 손쉽게 수정하고 추천까지 보는 앱"
      description="핵심 기능만 빠르게 볼 수 있게 단순하게 정리했습니다. 스캔, 수정, AI 추천, 3D 확인까지 한 흐름으로 이어집니다."
    >
      <View style={styles.metricsRow}>
        <Metric title="스캔 소스" value={project.scanSource === 'roomplan' ? 'iOS 초안' : project.scanSource} tone="sky" />
        <Metric title="현재 방" value={room.name} tone="warm" />
        <Metric title="추천안" value={`${project.recommendations.length}개`} tone="mint" />
      </View>

      <SurfaceCard
        title="지금 가능한 것"
        subtitle="기능은 모두 보이되 설명은 짧고 직관적으로 줄였습니다."
        tone="warm"
      >
        <Text style={styles.listItem}>- 방 초안 보기</Text>
        <Text style={styles.listItem}>- 가구 위치 수정</Text>
        <Text style={styles.listItem}>- AI 배치 추천</Text>
        <Text style={styles.listItem}>- 3D 결과 확인</Text>
      </SurfaceCard>

      <SurfaceCard
        title="현재 샘플 상태"
        subtitle="테스트용 방 데이터와 추천 결과가 이미 연결돼 있습니다."
        tone="mint"
      >
        <Text style={styles.listItem}>- 가구 {room.furniture.length}개</Text>
        <Text style={styles.listItem}>- 천장 높이 {room.ceilingHeightCm ?? 0}cm</Text>
        <Text style={styles.listItem}>- 상태 {project.status}</Text>
      </SurfaceCard>

      <View style={styles.actionRow}>
        <ActionButton label="스캔 보기" onPress={() => onNavigate('scan')} accent />
        <ActionButton label="2D 수정" onPress={() => onNavigate('edit')} secondary />
        <ActionButton label="3D 결과" onPress={() => onNavigate('preview')} />
      </View>
    </ScreenShell>
  );
}

function Metric({
  title,
  value,
  tone,
}: {
  title: string;
  value: string;
  tone: 'sky' | 'warm' | 'mint';
}) {
  const toneStyle = {
    sky: colors.sky,
    warm: colors.peach,
    mint: colors.mint,
  } as const;

  return (
    <View style={[styles.metric, { backgroundColor: toneStyle[tone] }]}>
      <Text style={styles.metricTitle}>{title}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  accent,
  secondary,
}: {
  label: string;
  onPress: () => void;
  accent?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, accent && styles.buttonAccent, secondary && styles.buttonSecondary]}
    >
      <Text
        style={[
          styles.buttonLabel,
          accent && styles.buttonLabelAccent,
          secondary && styles.buttonLabelSecondary,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  metricsRow: {
    gap: 10,
  },
  metric: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
  },
  metricTitle: {
    color: colors.muted,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  metricValue: {
    marginTop: 6,
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  listItem: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
  },
  actionRow: {
    gap: 10,
  },
  button: {
    borderRadius: 18,
    paddingVertical: 15,
    paddingHorizontal: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
  },
  buttonAccent: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  buttonSecondary: {
    backgroundColor: '#EEF7FF',
    borderColor: '#C9E4F6',
  },
  buttonLabel: {
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
  buttonLabelAccent: {
    color: '#FFFFFF',
  },
  buttonLabelSecondary: {
    color: '#24597A',
  },
});
