// Button.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@hk/weave-ui_v0_2_0";
import "@hk/weave-ui_v0_2_0/globals.css";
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
  title: "v0.2.0/components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["default", "outline", "none", "home/primary"],
    },
    size: {
      control: "radio",
      options: ["default", "none", "icon", "home/sm", "home/lg"],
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
          "- **variants**: `default`, `none`, `home/primary`",
          "- **sizes**: `default`, `none`, `icon`, `home/sm`, `home/lg`",
          "- **로딩**: `isLoading`을 true로 지정하거나, 클릭 핸들러가 Promise를 반환하면 내부 `useLoading`로 자동 처리",
          '- **접근성**: 로딩 시 `aria-busy`, `aria-disabled`, `role="status"`(조건부) 세팅',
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
      <Button {...args} variant="default">
        default
      </Button>
      <Button {...args} variant="outline">
        outline
      </Button>
      <Button {...args} variant="none">
        none
      </Button>
      <Button {...args} variant="home/primary">
        home/primary
      </Button>
    </Section>
  ),
};

/**
 * Sizes — 각 size 시각 비교
 */
export const Sizes: StoryObj<React.ComponentProps<typeof Button>> = {
  render: (args) => (
    <Section title="Sizes">
      <Button {...args} size="home/sm">
        home/sm
      </Button>
      <Button {...args} size="default">
        default
      </Button>
      <Button {...args} size="home/lg">
        home/lg
      </Button>
      <Button {...args} size="icon" aria-label="icon">
        <Plus className="size-4" />
      </Button>
      <Button {...args} size="none">
        none
      </Button>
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
