# Progress

## 현재까지 완료

- 루트 워크스페이스 구성 완료
- Expo 기반 모바일 앱 시작점 생성 완료
- `README.md`, `setup.md`, `docs/project-plan.md` 작성 완료
- `docs/room-schema.md` 작성 완료
- `packages/domain`에 공통 타입 초안 생성 완료
- 모바일 앱에 홈/스캔/2D 수정/3D 화면 뼈대 연결 완료
- iOS/Android 모두 `자동 초안 -> 사용자 수정 -> AI 추천 -> 3D` 흐름으로 가기로 확정
- `npm install`, `npm run typecheck` 통과 확인 완료

## 현재 구조

- `apps/mobile`: Expo React Native 앱
- `packages/domain`: 공통 Room 타입
- `supabase/functions`: OpenAI 프록시 등 서버 측 함수 위치
- `supabase/migrations`: DB 스키마 위치
- `docs`: 기획/스키마/계획 문서

## 현재 시작 상태

- `apps/mobile`: Expo 기본 앱 생성 후 홈/스캔/2D 수정/3D 뼈대 화면까지 연결됨
- `packages/domain`: 공통 모델 패키지 시작 위치 확보됨
- `supabase`: 서버 측 함수와 DB 관리 위치만 생성됨
- `docs/project-plan.md`: 전체 계획과 체크리스트 정리됨
- `docs/room-schema.md`: Room schema 초안 작성됨

## 다음에 바로 할 일

1. `packages/domain`의 Room schema 더 구체화
   - 좌표계
   - opening/furniture 세부 필드
   - recommendation payload

2. Supabase 연동 시작
   - 프로젝트 생성
   - Auth/DB 기본 구조 설계
   - OpenAI 호출용 Edge Function 초안

3. 스캔 연동 문서화
   - iOS RoomPlan -> 공통 schema 변환
   - Android ARCore -> 공통 schema 변환

4. 2D 편집 화면을 실제 인터랙션 중심으로 확장
   - 가구 이동
   - 회전
   - opening 조정

## README 기준 다음 우선순위

1. `Room JSON schema` 초안 더 구체화
2. 모바일 홈/스캔/편집/결과 화면을 실제 기능 화면으로 확장
3. Supabase 프로젝트 연결
4. OpenAI 추천 함수 연결
5. iOS/Android 스캔 모듈 설계 시작

## 메모

- OpenAI 키는 앱에 넣지 않고 서버 측 함수에서만 사용
- Stripe는 아직 붙이지 않음
- `apps/mobile/.git`은 나중에 루트 git으로 정리 필요
