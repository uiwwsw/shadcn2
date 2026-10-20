# @uiwwsw/shadcn2

**@uiwwsw/shadcn2**는 shadcn 컴포넌트 모음을 uiwwsw 감성으로 재정비한 UI 패키지입니다.
스타일은 **Tailwind CSS v4 – CSS only** 방식으로 제공하며, 보다 세련된 다크/라이트 팔레트를 기본 제공합니다.

---

## Requirements

- **Local development:** `bun` ≥ 1.1.30
- **Peer dependencies:** `react`, `react-dom` (`^18.2.0 || ^19.0.0`)
- **개발 스타일 도구:** Tailwind CSS 4 (`package.json`의 개발 의존성)

```bash
bun add react react-dom tailwindcss
# 또는 npm install react react-dom tailwindcss
```

> Tailwind v4는 기본적으로 CSS 전용(@theme 등) 구성을 사용합니다. 별도 설정이 없다면 전역 CSS에 본 패키지의 스타일만 임포트하면 동작합니다.

---

## Install

```bash
bun add @uiwwsw/shadcn2
# 또는 npm install @uiwwsw/shadcn2
```

---

## Setup (CSS 한 줄)

전역에서 다음 한 줄만 import 합니다.

```ts
import "@uiwwsw/shadcn2/globals.css";
```

```css
/* e.g. src/styles/globals.css */
@import "@uiwwsw/shadcn2/globals.css";
```

> 팀 스타일 토큰(색상, radius, spacing 등)은 이 CSS에서 일괄 제어됩니다.

### Tailwind content 경로 이해하기

패키지에는 `tailwind.config.cjs`가 포함되어 있으며 기본 `content`는 `./components/**/*.{ts,tsx}`입니다. 이 값은 데모 컴포넌트가 위치한 예시 경로이며, **실제 프로젝트에서는 자신의 UI 파일 경로로 교체**해야 합니다. 아래 예시들처럼 프로젝트의 페이지/컴포넌트 경로와 함께 `node_modules/@uiwwsw/shadcn2` 경로를 추가하면 Tailwind가 유틸리티를 정확히 수집할 수 있습니다.

### Next.js (App Router)

```ts
// tailwind.config.ts
import base from "@uiwwsw/shadcn2/tailwind.config";

export default {
  ...base,
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./node_modules/@uiwwsw/shadcn2/dist/**/*.{js,mjs}",
  ],
};
```

Next.js 기본 경로(`app/`, `components/`)를 추가하고, 배포 시에도 패키지 스타일이 추출되도록 `node_modules/@uiwwsw/shadcn2`를 포함합니다.

### Create React App

```js
// tailwind.config.cjs
const base = require("@uiwwsw/shadcn2/tailwind.config");

module.exports = {
  ...base,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@uiwwsw/shadcn2/dist/**/*.{js,mjs}",
  ],
};
```

CRA는 모든 화면이 `src/`에 존재하므로 해당 경로를 지정합니다. 필요에 따라 `public/` HTML 파일을 추가할 수 있습니다.

### Vite + React

```ts
// tailwind.config.ts
import base from "@uiwwsw/shadcn2/tailwind.config";
import type { Config } from "tailwindcss";

export default {
  ...base,
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
    "./node_modules/@uiwwsw/shadcn2/dist/**/*.{js,mjs}",
  ],
} satisfies Config;
```

Vite는 `index.html`과 `src/` 아래 React 파일을 포함하는 것이 일반적입니다. 상황에 맞게 경로를 추가하거나 제거하세요.

---

## Usage

```tsx
// Page.tsx
import { Button, HelloWorld } from "@uiwwsw/shadcn2";

export default function Page() {
  return (
    <div className="p-4 space-x-2">
      <Button>Click me</Button>
      <HelloWorld />
    </div>
  );
}
```

## 작업 플로우 (Work Flow)

팀의 개발 및 배포 절차는 다음 순서를 따릅니다.

1. **기능 개발 브랜치 분기**

   - 모든 작업은 `feature/**` 브랜치에서 시작합니다.  
     예시:
     ```bash
     git checkout -b feature/add-calendar-dialog
     ```

2. **head 환경에서 Storybook 완성**

   - 변경한 컴포넌트는 반드시 **`head` 디렉토리** 기준으로 Storybook을 작성/완성합니다.
   - Storybook 빌드 시 UI/스타일 이상이 없는지 확인합니다.
     ```bash
     bun run sb:dev
     ```
   - 스토리가 참조하는 정적 자산은 `stories/assets/`에 추가하고 상대 경로로 import 합니다. 스냅샷 시 자동으로 버전 폴더에 포함됩니다.

3. **새 버전 퍼블리시 (vX.Y 태그 생성)**

   - 완성된 버전을 테스트 후 새 버전 태그로 패키지를 **퍼블리시(publish)** 합니다.
   - package.json에 version을 변경합니다.

     ```bash
     bun pm version minor   # 또는 patch, major
     # 변경된 package.json의 version과 일치하는 vX.Y.Z 태그를 생성하고 push합니다.
     ```

   - 태그명은 `v*.*.*` 형태를 사용합니다. (예: `v0.2.3`, `v1.0.0` 등)
   - 주의: 태그명과 버전명이 같아야만 실제 패키지가 생성됩니다.
   - 태그가 push되면 GitHub Actions **Release** 워크플로우가 `bun install` → `bun run build` → `npm publish` 순으로 실행합니다.
     저장소 시크릿 `NPM_TOKEN`은 `NODE_AUTH_TOKEN`으로 전달되어 `publishConfig.registry`(기본 npm) 인증을 처리합니다.

4. **snapshot**

   - 패키지 생성이 완료되면,
   - Storybook Tailwind CSS를 최신화한 뒤 스냅샷을 생성합니다.
     ```bash
     bun run prebuild-storybook
     bun run snapshot
     ```
   - `bun run snapshot`은 head 폴더를 버전 폴더로 복제하고 레지스트리 패키지를 alias로 연결합니다.

5. **정상 동작 확인 및 main 머지**

   - Storybook, 빌드, 배포 패키지가 정상 작동하는지 검증 후  
     `main` 브랜치에 머지합니다.
     ```bash
     git checkout main
     git merge feature/add-calendar-dialog
     git push origin main
     ```

---

> 🧭 **정리**
>
> - 작업: `feature/**`
> - 검증: `head` 폴더에 현재 버전 스토리북 완성
> - 배포: package.json버전 변경 및 `v*.*.*` 태그로 패키지 퍼블리시
> - 구조 정리: `bun run snapshot`으로 자동처리
> - 통합: `main` 머지
>
> 이 워크플로우를 통해 버전별 스냅샷이 보존되고, `head`는 항상 “최신 개발 상태”를 유지합니다.

---

## Vercel Storybook 배포

Vercel에서 Storybook을 정적 사이트로 배포할 때는 다음 환경 변수를 설정합니다.

- `SB_MODE=prod`: 프로덕션 빌드 시 `stories/v*/**` 패턴만 포함하여 배포 용량을 줄입니다.
- `NODE_ENV=production`: Vite 최적화 및 의존성 트리 쉐이킹을 강제합니다.
- (선택) `STORYBOOK_DISABLE_TELEMETRY=1`: CI 빌드에서 Storybook 텔레메트리를 비활성화합니다.

현재 `package.json`에는 `vercel-build-storybook` 스크립트가 없습니다. 정의된 Storybook 빌드 스크립트를 사용합니다.

```bash
bun run prebuild-storybook
bun run build-storybook
```

빌드 결과물은 `storybook-static/` 디렉터리입니다. 현재 저장소 루트에는 `vercel.json`이 없으므로 Vercel 프로젝트의 빌드 명령과 출력 디렉터리를 별도로 확인하세요.

---

## 컴포넌트 스타일 베리에이션(Variants)

모든 컴포넌트의 스타일 베리에이션은 다음 규칙을 따릅니다.

1. **`none`**: 아무 클래스도 적용하지 않은 **기본(기초) 상태**입니다.
2. **`home/primary`**: 주 버튼/주 강조 스타일.

예시 (Button):

```tsx
<Button variant="none">Text</Button>
<Button variant="home/primary">Call to action</Button>
```

---

## Deprecation Policy (Component Maintenance)

본 문서는 컴포넌트의 수명주기, 디플리케이션(Deprecated) 절차, 제거 시점 기준을 정의합니다.

### 핵심 규칙

1. **디플리케이트 선언 후 "다음 Major 출시" 시점에 제거 가능.**

   - 즉, 둘 중 **빠른 기준**이 도래하면 삭제할 수 있습니다.

2. 디플리케이트 선언 시 반드시 다음을 명시합니다: **이유 / 대안 / 제거 예정일(또는 조건) / 추적 이슈 링크**.
3. 사용자에게 충분히 노출합니다: **개발 모드 콘솔 경고**, **Storybook 배지**, **CHANGELOG**, **마이그레이션 가이드**.

### 구현 예시

```ts
// Deprecated 예시 (개발 모드 경고)
if (process.env.NODE_ENV !== "production") {
  console.warn(
    "[@uiwwsw/shadcn2] <OldComponent> is deprecated and will be removed in v4 on 2025-05-01. Use <NewComponent> instead. See: https://…/migration"
  );
}
```

Storybook, CHANGELOG, 마이그레이션 가이드는 템플릿을 사용하여 동일 포맷으로 공지합니다.

---

## 트러블슈팅

### 스타일이 적용되지 않음

- 전역 CSS에서 `@import "@uiwwsw/shadcn2/globals.css";` 가 포함되어 있는지 확인하세요.
- 프레임워크(Next.js 등)에서 **글로벌 CSS 임포트 순서**가 올바른지 확인하세요.

---

## 변경 로그 요약 (가이드)

- `vX.Y.Z` 날짜 — 변경 요약

  - **Added**: 새 컴포넌트/베리에이션
  - **Changed**: 토큰 값 변경 (색상/타이포 등)
  - **Deprecated**: `OldComponent` → `NewComponent`로 교체
  - **Removed**: 디플리케이트 기한 도래로 제거
  - **Fixed**: 버그 수정

---

## 라이선스

MIT — uiwwsw

---
