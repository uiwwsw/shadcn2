// stories/select.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Select, type SelectOption } from "@hk/weave-ui_v0_2_2";
import "@hk/weave-ui_v0_2_2/globals.css";

/**
 * Select Stories
 * - 단순 API: options + (value|defaultValue) + onChange
 * - 제어형/비제어 예시, 사이즈, 긴 목록 스크롤, 비활성, 포지션 예시 포함
 */

const baseOptions: SelectOption[] = [
  { label: "JavaScript", value: "js" },
  { label: "TypeScript", value: "ts" },
  { label: "Python", value: "py" },
  { label: "Go (disabled)", value: "go", disabled: true },
];

const meta = {
  title: "v0.2.2/components/Select",
  component: Select,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "가장 단순한 API의 Select 컴포넌트. `options`와 `value`(또는 `defaultValue`)만 넘기면 나머지는 내부에서 처리합니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    // 내부에서 상태로 다루므로 Controls 비활성화
    value: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    onChange: { table: { disable: true } },

    // Controls로 다룰 공통 props
    options: { control: "object" },
    placeholder: { control: "text" },
    size: { control: { type: "radio" }, options: ["sm", "default"] },
    position: {
      control: { type: "radio" },
      options: ["popper", "item-aligned"],
    },
    disabled: { control: "boolean" },
    className: { control: false },
    contentClassName: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 (비제어) */
export const Basic: Story = {
  name: "Basic (Uncontrolled)",
  render: (args) => (
    <div className="flex flex-col items-center gap-3">
      <Select {...args} defaultValue="ts" />
    </div>
  ),
  args: {
    options: baseOptions,
    placeholder: "언어 선택",
    size: "default",
    position: "popper",
  },
};

/** 제어형 (value / onChange) */
export const Controlled: Story = {
  name: "Controlled (value / onChange)",
  render: (args) => {
    const [value, setValue] = React.useState<string>("js");
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">현재 값: {value}</div>
        <Select {...args} value={value} onChange={setValue} />
        <div className="flex gap-2">
          <button
            className="rounded border px-2 py-1 text-sm"
            onClick={() => setValue("ts")}
          >
            set: ts
          </button>
          <button
            className="rounded border px-2 py-1 text-sm"
            onClick={() => setValue("py")}
          >
            set: py
          </button>
        </div>
      </div>
    );
  },
  args: {
    options: baseOptions,
    placeholder: "언어 선택",
  },
};

/** 사이즈 (sm / default) */
export const Sizes: Story = {
  name: "Sizes",
  render: (args) => (
    <div className="flex flex-col items-start gap-6">
      <Select {...args} size="sm" defaultValue="js" />
      <Select {...args} size="default" defaultValue="ts" />
    </div>
  ),
  args: {
    options: baseOptions,
    placeholder: "크기 선택",
  },
};

/** 긴 목록 + 스크롤 (position='popper') */
export const LongList: Story = {
  name: "Long List + Scroll",
  render: (args) => {
    const options: SelectOption[] = Array.from({ length: 40 }, (_, i) => ({
      label: `Item ${i + 1}`,
      value: `item-${i + 1}`,
    }));
    return (
      <div className="flex flex-col items-center gap-3">
        <Select {...args} options={options} placeholder="긴 목록" />
      </div>
    );
  },
  args: {
    position: "popper",
    options: [],
  },
};

/** 비활성 상태 */
export const Disabled: Story = {
  name: "Disabled",
  render: (args) => (
    <div className="flex flex-col items-center gap-3">
      <Select {...args} disabled defaultValue="js" />
    </div>
  ),
  args: {
    options: baseOptions,
    placeholder: "선택 불가",
  },
};

/** item-aligned 포지션 예시 */
export const ItemAlignedPosition: Story = {
  name: "Position: item-aligned",
  render: (args) => (
    <div className="flex flex-col items-center gap-3">
      <Select {...args} position="item-aligned" defaultValue="py" />
    </div>
  ),
  args: {
    options: baseOptions,
    placeholder: "item-aligned",
    size: "default",
  },
};
