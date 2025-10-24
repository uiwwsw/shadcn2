// stories/combobox.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";

// ⚠️ 컴포넌트 경로 확인: 파일 위치가 다르면 경로만 바꿔주세요.
import {
  Combobox,
  ComboboxMultipleProps,
  ComboboxSingleProps,
} from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";

const DEFAULT_OPTIONS = [
  { label: "Apple", value: "a" },
  { label: "Banana", value: "b" },
  { label: "Cherry", value: "c" },
  { label: "Durian", value: "d" },
  { label: "Grape", value: "g" },
];

const meta: Meta<React.ComponentProps<typeof Combobox>> = {
  title: "components/Combobox",
  component: Combobox,
  tags: ["autodocs"],
  args: {
    options: DEFAULT_OPTIONS,
    placeholder: "선택해주세요.",
    emptyText: "검색 결과가 없습니다.",
    className: "min-w-[220px]",
  },
  argTypes: {
    mode: { table: { disable: true } },
    maxLength: { control: "number" },
    value: { control: false },
    defaultValue: { control: false },
    onSelect: { action: "onSelect" },
    onClose: { action: "onClose" },
    className: { control: "text" },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "- **단일 모드**: 기본값인 `multiple=false`에서는 한 항목만 선택하며 선택 즉시 팝오버가 닫힙니다.",
          "- **다중 모드**: `multiple=true`로 지정하면 여러 항목을 체크박스처럼 선택할 수 있습니다.",
          "- **선택 이벤트**: `onSelect`는 단일 모드에서는 문자열, 다중 모드에서는 문자열 배열을 반환합니다.",
          "- **닫힘 이벤트**: `onClose`는 사용자가 팝오버를 닫을 때마다 호출됩니다.",
          "- **상태 정규화**: 내부에서는 항상 배열 형태로 값을 관리해 일관된 UI 로직을 유지합니다.",
        ].join("\n"),
      },
    },
  },
};
export default meta;

/** 기본 플레이그라운드 (단일, 비제어) */
export const Playground: StoryObj<React.ComponentProps<typeof Combobox>> = {
  args: {
    defaultValue: undefined,
  },
};

/** 단일 — 제어형 예시 */
export const SingleControlled: StoryObj<ComboboxSingleProps> = {
  render: (args) => {
    const [val, setVal] = React.useState<string | undefined>("b");
    return (
      <Combobox
        {...args}
        value={val}
        onSelect={(v) => {
          setVal(v);
          args.onSelect?.(v);
        }}
      />
    );
  },
};

/** 다중 — 비제어 예시 */
export const MultipleUncontrolled: StoryObj<ComboboxMultipleProps> = {
  args: {
    mode: "multi",
    defaultValue: ["a", "c"],
  },
};

/** 다중 — 제어형 예시 */
export const MultipleControlled: StoryObj<ComboboxMultipleProps> = {
  args: {
    mode: "multi",
    maxLength: 2,
  },
  render: (args) => {
    const [vals, setVals] = React.useState<string[] | undefined>(["b"]);
    return (
      <Combobox
        {...args}
        value={vals}
        onSelect={(v) => {
          setVals(v);
          args.onSelect?.(v);
        }}
      />
    );
  },
};

/** 넓이 추적(트리거 width에 맞춰 Popover 너비 맞춤) 확인용 */
export const WidthSyncDemo: StoryObj<React.ComponentProps<typeof Combobox>> = {
  args: {
    className: "w-[320px]",
  },
  parameters: {
    docs: {
      description: {
        story:
          "트리거 버튼의 boundingRect.width를 읽어 PopoverContent 너비를 동일하게 맞춥니다.",
      },
    },
  },
};
