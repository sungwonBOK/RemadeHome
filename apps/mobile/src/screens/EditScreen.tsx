import { StyleSheet, Text } from 'react-native';

import type { RoomProject } from '@remadehome/domain';

import { RoomPlanCard } from '../components/RoomPlanCard';
import { ScreenShell } from '../components/ScreenShell';
import { SurfaceCard } from '../components/SurfaceCard';
import { colors } from '../theme/tokens';
import { wallLengthCm } from '../utils/room-geometry';

type EditScreenProps = {
  project: RoomProject;
};

export function EditScreen({ project }: EditScreenProps) {
  const room = project.rooms[0];

  return (
    <ScreenShell
      eyebrow="2D 수정"
      title="스캔이 조금 달라도 여기서 쉽게 맞추면 됩니다."
      description="AI 추천과 3D 결과는 이 수정 화면의 데이터를 기준으로 돌아가게 됩니다."
    >
      <RoomPlanCard
        room={room}
        title="방 초안"
        subtitle="벽, 문, 창문, 가구 위치를 여기서 손볼 수 있게 만듭니다."
      />

      <SurfaceCard
        title="우선 넣을 수정 기능"
        subtitle="처음엔 많이 넣기보다 자주 쓰는 동작부터 가볍게 갑니다."
        tone="mint"
      >
        <Text style={styles.item}>- 가구 이동</Text>
        <Text style={styles.item}>- 가구 회전</Text>
        <Text style={styles.item}>- 문/창문 위치 조정</Text>
        <Text style={styles.item}>- 불확실한 항목 강조</Text>
      </SurfaceCard>

      <SurfaceCard
        title="현재 방 정보"
        subtitle="샘플 데이터 기준으로 기본 정보가 이미 연결되어 있습니다."
        tone="warm"
      >
        {room.walls.map((wall, index) => (
          <Text key={wall.id} style={styles.item}>
            - 벽 {index + 1}: {wallLengthCm(wall)}cm
          </Text>
        ))}
        <Text style={styles.item}>- 개구부 {room.openings.length}개</Text>
        <Text style={styles.item}>- 수정 가능한 가구 {room.furniture.length}개</Text>
      </SurfaceCard>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  item: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
});
