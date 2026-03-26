# RemadeHome

핸드폰으로 방을 스캔하거나 촬영한 뒤, 자동으로 방 구조와 가구 배치를 초안으로 만들고 사용자가 수정한 다음 AI 추천과 3D 배치 결과를 확인하는 모바일 앱 프로젝트입니다.

## 확정 방향

- 기준 범위: `방 1개`
- 스캔 결과: `자동 초안 + 사용자 수정`
- 3D 렌더링: `MVP 포함`
- iOS/Android 공통 정책: 두 플랫폼 모두 스캔 결과를 사용자가 수정 가능해야 함

## 기술 스택

### 모바일

- `React Native + Expo`
- `TypeScript`
- 추후 3D 렌더링: `@react-three/fiber/native`

### 스캔

- iOS: `Swift + RoomPlan`
- Android: `Kotlin + ARCore`
- 두 플랫폼 모두 최종 출력은 공통 `Room JSON schema`로 변환

### 백엔드/인프라

- `Supabase Auth`
- `Supabase Postgres`
- `Supabase Storage`
- `Supabase Edge Functions`

### AI/결제

- AI 추천: `OpenAI API`
- 결제: `Stripe` (유료화 시점에 도입)

## MVP 목표

1. 사용자가 방 하나를 생성한다.
2. iOS 또는 Android에서 방 스캔 초안을 만든다.
3. 벽, 문, 창문, 가구 위치를 사용자가 수정한다.
4. AI 추천을 요청한다.
5. 추천 결과를 2D와 3D로 확인한다.

## 실제 제품 방향

- 프로젝트/방 저장 및 불러오기
- 로그인/회원가입
- 추천 이력 관리
- 결제 및 구독
- 향후 웹 관리자 또는 소개 사이트는 `apps/web`로 분리 가능

## 아키텍처 원칙

- 앱 UI와 네이티브 스캔은 분리한다.
- OpenAI 키는 앱에 넣지 않는다.
- 공통 데이터 계약은 `packages/domain`에서 관리한다.
- 스캔 품질 차이는 사용자 수정 UX로 흡수한다.
- MVP는 과한 자동화보다 전체 흐름 완성에 집중한다.

## 권장 파일 구조

```text
RemadeHome/
  apps/
    mobile/                   # Expo React Native 앱
    web/                      # 추후 추가 가능
  packages/
    domain/                   # room/layout/furniture 공통 타입과 schema
  supabase/
    functions/                # OpenAI 프록시, 추후 Stripe webhook
    migrations/               # DB schema
  docs/
    project-plan.md           # 전체 계획과 체크리스트
  setup.md                    # 설치/실행/배포 명령어 모음
  README.md                   # 확정안 요약
```

## 현재 시작 상태

- [`apps/mobile`](C:\Users\sungw\Desktop\RemadeHome\apps\mobile): Expo 기본 앱 생성 완료
- [`packages/domain`](C:\Users\sungw\Desktop\RemadeHome\packages\domain): 공통 모델 패키지 시작 위치
- [`supabase`](C:\Users\sungw\Desktop\RemadeHome\supabase): 서버 측 함수와 DB 관리 위치
- [`docs/project-plan.md`](C:\Users\sungw\Desktop\RemadeHome\docs\project-plan.md): 진행 계획과 체크리스트

## 다음 우선순위

1. `Room JSON schema` 초안 작성
2. 모바일 홈/스캔/편집/결과 화면 뼈대 구성
3. Supabase 프로젝트 연결
4. OpenAI 추천 함수 연결
5. iOS/Android 스캔 모듈 설계 시작
