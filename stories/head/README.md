# `stories/head/`

`head` 폴더는 다음 릴리스에 포함될 Storybook 스토리를 준비하는 작업 공간입니다. 스냅샷 시 이 폴더 전체가 버전 디렉터리(`stories/v*`)로 복제되므로, 구조와 자산을 항상 최신 상태로 유지해야 합니다.

## 디렉터리 가이드

- `components/`
  - 컴포넌트 스토리를 보관합니다. Storybook title은 `components/*` 접두를 사용합니다.
- `hooks/`
  - 훅 스토리를 보관합니다. Storybook title은 `hooks/*` 접두를 사용합니다.
- `foundations/`
  - 토큰, 변수 등 기초 레이어에 대한 스토리를 보관합니다.

## 정적 자산 사용하기

공통으로 사용하는 이미지, JSON 등 정적 자산은 `stories/assets/`에 추가하고 스토리에서는 상대 경로로 불러옵니다.

예시:

```tsx
import thumbnail from "../../assets/thumbnail.png";
```

`snapshot-head` 스크립트가 실행되면 `stories/assets/`의 내용을 버전 폴더에도 함께 복사하므로, 특정 버전에 필요한 자산이 유실되지 않습니다.

## 기본 스토리 템플릿

새 스토리를 작성할 때는 아래 패턴을 권장합니다.

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";

const meta = {
  title: "components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: "Button",
  },
};
```

스토리 내부에서 추가 스타일이 필요하다면 `stories/assets/` 또는 패키지 내부 자산을 활용해 주세요.
