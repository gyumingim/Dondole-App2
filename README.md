# 돈돌씨 (Dondole-App2)

아이·보호자용 금융 교육 앱의 **초기 화면 시제품**. [Lovable](https://lovable.dev) 로 만든 Vite + React 코드를 React Native 로 옮기던 중에 멈췄다.

이후 버전은 [Dondole-App-Final](https://github.com/gyumingim/Dondole-App-Final) 이다. **새로 이어서 개발한다면 그쪽을 쓸 것.** 이 저장소는 화면 흐름과 목업을 참고하는 용도다.

## 들어 있는 것

| 경로 | 내용 |
|---|---|
| `src/pages/` | 처음 만든 **웹** 화면: 로그인·시작·가입·대시보드·퀴즈·지출 |
| `src/screens/` | 같은 화면의 **React Native** 버전 |
| `src/App.tsx` | 현재 진입 화면. React Navigation 으로 `src/screens` 를 연결 |
| `src/services/api.ts` | **가짜 API.** 사용자·지출·퀴즈가 코드에 고정돼 있다 |
| `src/store/atoms.ts` | jotai 상태 (사용자·잔액·지출·수입) |
| `src/components/` | shadcn-ui 부품과 공통 스타일 |

## 실행

```bash
npm install
npm run dev      # http://localhost:8080
```

시험 계정: `user1` / `password1`(아이), `guardian1` / `password1`(보호자). 실제 계정이 아니라 `api.ts` 에 적힌 예시다.

## 알려진 문제

- 마지막 커밋에서 `src/App.tsx` 가 React Native 로 바뀌었지만 `npm run dev` 는 여전히 **Vite(웹)** 다. 웹 화면이 뜨는지 확인하지 않았다.
- `app.json` 은 `assets/icon.png`, `assets/splash.png` 를 가리키지만 저장소에 `assets/` 가 없다.
- 서버 연결이 없다. 새로고침하면 데이터가 처음으로 돌아간다.

## 이어서 하려면

1. 웹과 앱 중 하나로 정한다. 웹이면 `App.tsx` 를 `src/pages` 로 되돌리고, 앱이면 Expo 설정과 `assets/` 를 채운다.
2. `src/services/api.ts` 를 실제 서버 호출로 바꾼다.
3. `src/pages` 와 `src/screens` 의 중복을 하나로 줄인다.
