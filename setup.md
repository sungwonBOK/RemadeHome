# Setup

## 목표

이 프로젝트를 로컬에서 바로 실행하고, 이후 Supabase와 앱 배포까지 이어질 수 있게 최소 명령어를 한곳에 모아둡니다.

## 현재 기준

- 패키지 매니저: `npm`
- 앱 실행 진입점: 루트 워크스페이스
- 모바일 앱 위치: `apps/mobile`

## 사전 설치

### 필수

- `Node.js 22+`
- `npm 11+`
- `Git`

### 모바일 개발용

- Android 개발: `Android Studio`, Android SDK, 에뮬레이터 또는 실기기
- iOS 개발: `macOS + Xcode` 필요

### 나중에 필요

- `Supabase CLI`
- `EAS CLI`

## 설치 명령어

루트에서 실행:

```bash
npm install
```

## 개발 실행 명령어

루트에서 실행:

```bash
npm run dev
```

모바일 앱 실행:

```bash
npm run android
npm run ios
npm run web
```

타입 체크:

```bash
npm run typecheck
```

## Supabase 연결 예정 명령어

실제 연결 단계에서 사용:

```bash
npm install -g supabase
supabase login
supabase init
supabase link --project-ref <project-ref>
supabase functions deploy recommend-layout
```

## Expo 배포 예정 명령어

앱 배포 준비 단계에서 사용:

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android
eas build --platform ios
```

## 메모

- OpenAI API 키는 앱에 넣지 않고 서버 측 함수에서만 사용합니다.
- iOS와 Android 스캔 결과는 모두 사용자 수정 단계를 거칩니다.
- `apps/mobile/.git`은 Expo가 생성한 중첩 저장소라서, 루트 git 저장소를 만들 때 정리하는 편이 좋습니다.
