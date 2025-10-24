// Button.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, BUTTON_SIZES, BUTTON_VARIANTS } from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";
import { Plus, Mail } from "lucide-react";

// 스토리 공통 레이아웃
const Section: React.FC<React.PropsWithChildren<{ title?: string }>> = ({
  title,
  children,
}) => (
  <div style={{ display: "grid", gap: 12 }}>
    {title ? <h4 style={{ margin: 0 }}>{title}</h4> : null}
    <div className="*:vertial-">{children}</div>
  </div>
);

const meta: Meta<React.ComponentProps<typeof Button>> = {
  title: "components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: BUTTON_VARIANTS,
    },
    size: {
      control: "radio",
      options: BUTTON_SIZES,
    },
    isLoading: { control: "boolean" },
    asChild: { control: "boolean" },
    className: { control: "text" },
    onClick: { action: "clicked" },
  },
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    isLoading: undefined,
    asChild: false,
    // 스피너 absolute 포지션을 위해 기본적으로 relative 부여
    className: "relative",
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "- **변형(variant)**: `default`, `none`, `home/primary` 값을 제공하여 상황에 맞는 스타일을 선택할 수 있습니다.",
          "- **크기(size)**: `default`, `none`, `icon`, `home/sm`, `home/lg` 옵션으로 버튼 크기를 조절합니다.",
          "- **로딩 처리**: `isLoading`을 true로 설정하거나 클릭 핸들러가 Promise를 반환하면 내부 `useLoading` 훅이 자동으로 로딩 상태를 관리합니다.",
          "- **접근성**: 로딩 중에는 `aria-busy`, `aria-disabled`, 조건부 `role=\"status\"` 속성으로 보조기기 대응을 강화합니다.",
        ].join("\n"),
      },
    },
  },
};

export default meta;

/**
 * Playground — 컨트롤로 variant/size/isLoading/asChild 등을 바꿔보세요.
 */
export const Playground: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => <Button {...args} />,
};

/**
 * Variants — 각 variant 시각 비교
 */
export const Variants: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => (
    <Section title="Variants">
      {BUTTON_VARIANTS.map((variant) => (
        <Button {...args} key={variant} variant={variant}>
          {variant}
        </Button>
      ))}
    </Section>
  ),
};

/**
 * Sizes — 각 size 시각 비교
 */
export const Sizes: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => (
    <Section title="Sizes">
      {BUTTON_SIZES.map((size) => (
        <Button {...args} key={size} size={size}>
          {size}
        </Button>
      ))}
    </Section>
  ),
};

/**
 * WithIcons — 좌우 아이콘 포함 버튼
 */
export const WithIcons: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => (
    <Section title="With icons">
      <Button {...args}>
        <Plus className="size-4" />
        Create
      </Button>
      <Button {...args}>
        <Mail className="size-4" />
        Send
      </Button>
    </Section>
  ),
};

/**
 * LoadingManual — 수동 로딩 상태
 */
export const LoadingManual: StoryObj<React.ComponentProps<typeof Button>> = {
  args: {
    isLoading: true,
    children: "Loading…",
  },
  render: (args) => <Button {...args} />,
};

/**
 * LoadingOnClick — 클릭 시 비동기 동작을 Promise로 래핑하여 내부 useLoading이 자동 로딩 처리
 * (컴포넌트 내부에서 onClick 반환값을 Promise.resolve로 감쌉니다)
 */
export const LoadingOnClick: StoryObj<React.ComponentProps<typeof Button>> = {
  args: {
    children: "Fetch data (1.2s)",
  },
  render: (args) => {
    const handleAsync = React.useCallback(async () => {
      // 데모를 위한 인위적 지연
      await new Promise((r) => setTimeout(r, 1200));
    }, []);
    return <Button {...args} onClick={handleAsync} />;
  },
};

/**
 * AsChild — <a> 태그 등으로 감싸서 사용 (Radix Slot)
 */
export const AsChild: StoryObj<React.ComponentProps<typeof Button>> = {
  args: {
    asChild: true,
    children: (
      <a href="#" onClick={(e) => e.preventDefault()}>
        Anchor as Button
      </a>
    ),
  },
  render: (args) => <Button {...args} />,
};

/**
 * Disabled — disabled / loading+disabled 상태
 */
export const Disabled: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => (
    <Section title="Disabled states">
      <Button {...args} disabled>
        Disabled
      </Button>
      <Button {...args} isLoading disabled>
        Disabled + Loading
      </Button>
    </Section>
  ),
};
