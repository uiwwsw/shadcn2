# [📦 Weave UI](https://digitest.hankookilbo.com/weave-ui-storybook) — Change Log

모든 변경 사항은 이 문서에 기록됩니다.
All notable changes to this project will be documented in this file.

---

## [0.2.2] - 2025-10-20

### ❌ Removed

- **Delete Components**
  - `CalendarDialog` — 컴포넌트 삭제

### ✨ Added

- **New Components**
  - `DatePicker` — 팝오버형식으로 CalendarDialog 대체 컴포넌트

---

## [0.2.1] - 2025-10-20

### 🧩 Edited

- **Rename Hooks**
  - `useLatestState` — `usePriorityState` 로 이름변경

---

## [0.2.0] - 2025-10-17

### 🧩 Edited

- **Project Structure**

  - 내부 폴더 구조 정리: `components`, `hooks`, `variables` 폴더 추가로 구조 일원화

### ✨ Added

**새로 추가됨 / New Features**

- **New Hooks**

  - `useLatest` — 가장 최근 상태를 추적하는 커스텀 훅 추가
  - `useNextTick` — microtask 큐(next tick)에 콜백을 예약하는 훅 추가

- **New Stories**

  - `useDebounced`
  - `useDefaultProp`
  - `useLatestState`
  - `useMediaQuery`
  - `useNextTick`
  - `usePreservedReference`
  - `usePrevious`
  - `useTimeout`

  → 신규 훅들의 동작을 시각적으로 확인할 수 있는 Storybook 데모 추가

---

## [0.1.3] - 2025-10-16

### ✨ Added

**새로 추가됨 / New Features**

- **New Components**

  - `Label` — 폼 요소용 텍스트 라벨 컴포넌트 추가
  - `Checkbox` — 체크박스 컴포넌트 추가

- **New Stories**
  - `Checkbox` — 체크박스 컴포넌트용 Storybook 추가 (기본형, 비활성, 카드형 선택 UI 포함)

---

## [0.1.2] - 2025-10-16

### ✨ Added

**새로 추가됨 / New Features**

- **New Components**

  - `Sonner` — 알림(Toast) 컴포넌트 추가

- **New Stories**

  - `CSS Variables` — CSS 변수 미리보기용 Storybook 추가

---

## [0.1.1] - 2025-10-16

### 🧩 Edited

**수정됨 / Updated**

- **Button**

  - `home/primary` 색상(Color Token) 변경

---

## [0.1.0] - 2025-10-16

### ✨ Added

**신규 추가 / Initial Release**

- **New Components**

  - `Button`
  - `CalendarDialog`
  - `Calendar`
  - `Combobox`
  - `Dialog`
  - `Input`
  - `Paginator`
  - `Select`
  - `Spinner`

- UI 컴포넌트 **9종 신규 추가**

---

> 📘 **Note**
>
> - 버전 표기는 [Semantic Versioning](https://semver.org/) 규칙을 따릅니다.
> - 변경 내용은 다음 4개 섹션으로 분류됩니다:
>
>   - ✨ **Added** — 새로 추가된 기능 또는 컴포넌트
>   - 🧩 **Edited** — 수정·개선된 내용
>   - 🛠 **Fixed** — 버그 수정
>   - ❌ **Removed** — 삭제된 기능 또는 항목

---
