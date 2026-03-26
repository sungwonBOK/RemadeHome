import { StyleSheet, Text } from 'react-native';

import type { RoomProject } from '@remadehome/domain';

import { Preview3DCard } from '../components/Preview3DCard';
import { RoomPlanCard } from '../components/RoomPlanCard';
import { ScreenShell } from '../components/ScreenShell';
import { SurfaceCard } from '../components/SurfaceCard';
import { colors } from '../theme/tokens';

type Preview3DScreenProps = {
  project: RoomProject;
};

export function Preview3DScreen({ project }: Preview3DScreenProps) {
  const room = project.rooms[0];
  const recommendation = project.recommendations[0];

  return (
    <ScreenShell
      eyebrow="3D 결과"
      title="추천된 배치를 한눈에 보기 좋게 확인하는 화면"
      description="처음에는 사실적인 렌더링보다, 배치가 잘 보이는 단순한 3D에 집중합니다."
    >
      <Preview3DCard furniture={recommendation?.furniture ?? room.furniture} />

      <RoomPlanCard
        room={room}
        furniture={recommendation?.furniture}
        title="추천 배치"
        subtitle={recommendation?.summary ?? '아직 추천 결과가 없습니다.'}
      />

      <SurfaceCard
        title="추천 상태"
        subtitle="수정한 방을 기준으로 추천안을 저장하고 다시 볼 수 있게 합니다."
        tone="lavender"
      >
        <Text style={styles.item}>- 테마 {recommendation?.theme ?? '없음'}</Text>
        <Text style={styles.item}>- 점수 {recommendation?.score ?? 0}</Text>
        <Text style={styles.item}>- 추천 가구 배치 {recommendation?.furniture.length ?? 0}개</Text>
      </SurfaceCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  item: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    textTransform: 'capitalize',
  },
});
