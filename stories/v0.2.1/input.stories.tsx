// Input.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Input,
  INPUT_SIZES,
  INPUT_VARIANTS,
  type InputProps,
} from "@hk/weave-ui_v0_2_1";
import "@hk/weave-ui_v0_2_1/globals.css";

const meta: Meta<InputProps> = {
  title: "v0.2.1/components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "radio",
      options: ["text", "password", "number", "currency", "tel"],
    },
    variant: {
      control: "radio",
      options: INPUT_VARIANTS,
    },
    size: {
      control: "radio",
      options: INPUT_SIZES,
    },
    currencyAllowDecimal: {
      control: "boolean",
    },
    onValueChange: { table: { disable: true } },
    className: { control: "text" },
  },
  args: {
    type: "text",
    variant: "default",
    size: "default",
    placeholder: "입력하세요",
    currencyAllowDecimal: true,
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "확장 타입 지원:",
          "- `number` : 숫자(소수점 허용 여부는 `currencyAllowDecimal`로 제어)",
          "- `currency` : 표시값은 천단위 콤마, `onValueChange`는 숫자(number) 제공",
          "- `tel` : 한국형 하이픈 자동 포맷, `onValueChange`는 숫자만의 문자열",
          "- `text`/`password` : 기본 동작",
          "",
          "`onValueChange(v)`는 정규화된 값만 전달합니다(이벤트 아님).",
          "모바일 키패드는 `inputMode/pattern`으로 타입에 맞게 유도합니다.",
        ].join("\n"),
      },
    },
  },
};

export default meta;

/**
 * 공통 렌더러: 스토리 별로 같은 UX(표시값/정규화값 미러링) 사용
 */
function ControlledDemo(args: InputProps) {
  const [raw, setRaw] = React.useState<string | number | undefined>(args.value);
  const [normalized, setNormalized] = React.useState<
    string | number | undefined
  >("");

  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 440 }}>
      <Input
        {...args}
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        onValueChange={(v) => setNormalized(v)}
      />
      <div style={{ fontSize: 12, opacity: 0.8 }}>
        <div>
          <b>표시값(value):</b> <code>{String(raw ?? "")}</code>
        </div>
        <div>
          <b>정규화(onValueChange):</b> <code>{String(normalized ?? "")}</code>
        </div>
      </div>
    </div>
  );
}

/** Playground: 컨트롤로 variant/size/type 등을 바꿔보세요. */
export const Playground: StoryObj<InputProps> = {
  render: (args) => <ControlledDemo {...args} />,
};

/** Currency: 천단위 콤마 및 숫자 콜백 확인 */
export const Currency: StoryObj<InputProps> = {
  args: {
    type: "currency",
    placeholder: "가격을 입력하세요",
    currencyAllowDecimal: true,
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** NumberInteger: 정수 전용 숫자 입력(소수 비허용) */
export const NumberInteger: StoryObj<InputProps> = {
  args: {
    type: "number",
    placeholder: "정수만 입력",
    currencyAllowDecimal: false,
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** NumberDecimal: 소수 허용 숫자 입력 */
export const NumberDecimal: StoryObj<InputProps> = {
  args: {
    type: "number",
    placeholder: "소수 허용",
    currencyAllowDecimal: true,
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** Tel: 한국형 전화번호 포맷 */
export const Tel: StoryObj<InputProps> = {
  args: {
    type: "tel",
    placeholder: "010-1234-5678",
    defaultValue: "010",
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** Unstyled: variant none — 완전 언스타일드(base만) */
export const Unstyled: StoryObj<InputProps> = {
  args: {
    variant: "none",
    placeholder: "언스타일드 (외부에서 className으로 제어)",
  },
  render: (args) => <ControlledDemo {...args} />,
};

/** Sizes: sm / default / lg 비교 */
export const Sizes: StoryObj<InputProps> = {
  args: {
    type: "text",
  },
  render: (args) => (
    <div style={{ display: "grid", gap: 8, maxWidth: 440 }}>
      <Input {...args} size="sm" placeholder="size=sm" />
      <Input {...args} size="default" placeholder="size=default" />
      <Input {...args} size="lg" placeholder="size=lg" />
    </div>
  ),
};
