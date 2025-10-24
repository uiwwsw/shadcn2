/**
 * 향상된 DatePicker 컴포넌트의 사용 예제를 모은 Storybook 파일입니다.
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent } from "@storybook/testing-library";
import { ko } from "date-fns/locale";

// NOTE: adjust this import path to where your component lives.
import { DatePicker } from "@uiwwsw/shadcn2";

const meta = {
  title: "components/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
    docs: {
      description: {
        component:
          "단일 날짜 선택과 범위 제한, 초기화/오늘 버튼, 폼 연동 등 다양한 시나리오를 아우르는 고급 날짜 선택기를 제공합니다.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[320px] p-8">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    value: { control: false },
    onChange: { action: "changed" },
    locale: { control: false },
    minDate: { control: false },
    maxDate: { control: false },
  },
  args: {
    placeholder: "Pick a date",
  },
} satisfies Meta<typeof DatePicker>;

export default meta;

type Story = StoryObj<typeof meta>;

/** 기본 (비제어) */
export const Default: Story = {
  args: {
    defaultValue: null,
  },
};

/** 제어형: 외부 상태로 값 관리 */
export const Controlled: Story = {
  render: () => {
    const [val, setVal] = React.useState<Date | null>(new Date());
    return (
      <div className="space-y-3">
        <DatePicker value={val} onChange={setVal} formatStr="PP" />
        <div className="text-sm">
          Selected: {val?.toDateString() ?? "(none)"}
        </div>
      </div>
    );
  },
};

/** 최소/최대 및 사용자 정의 비활성 조건 */
export const WithMinMaxAndDisabled: Story = {
  args: {
    minDate: new Date(2024, 0, 1),
    maxDate: new Date(2026, 11, 31),
    // disable weekends example
    isDateDisabled: (d: Date) => [0, 6].includes(d.getDay()),
    placeholder: "Weekdays only",
  },
};

/** 초기화/오늘 버튼 및 닫힘 동작 토글 */
export const WithClearAndToday: Story = {
  args: {
    clearable: true,
    showToday: true,
    closeOnSelect: true,
  },
};

/** 선택 후에도 팝오버 유지 (closeOnSelect=false) */
export const KeepOpenOnSelect: Story = {
  args: {
    closeOnSelect: false,
    placeholder: "Stays open after select",
  },
};

/** 로케일 및 포맷팅 (한국어) */
export const LocaleKO: Story = {
  args: {
    locale: ko,
    formatStr: "PPP",
    placeholder: "날짜를 선택하세요",
  },
};

/** 읽기 전용 및 비활성 상태 */
export const ReadOnlyAndDisabled: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-medium">ReadOnly</div>
        <DatePicker readOnly defaultValue={new Date()} />
      </div>
      <div className="space-y-2">
        <div className="text-sm font-medium">Disabled</div>
        <DatePicker disabled defaultValue={new Date()} />
      </div>
    </div>
  ),
};

/** 폼 연동: hidden input으로 yyyy-MM-dd 전송 */
export const InsideForm: Story = {
  render: () => {
    const [posted, setPosted] = React.useState<string>("");
    return (
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          setPosted(String(fd.get("startDate")));
        }}
      >
        <DatePicker name="startDate" />
        <div>
          <button className="rounded-md border px-3 py-1 text-sm" type="submit">
            Submit
          </button>
          <div className="text-sm">Posted: {posted || "(empty)"}</div>
        </div>
      </form>
    );
  },
};

/** 초기 값이 있는 상태에서 Clear 버튼 확인 */
export const WithDefaultValueClearable: Story = {
  args: {
    defaultValue: new Date(),
    clearable: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // open popover
    await userEvent.click(canvas.getByRole("button", { name: /choose date/i }));
    if (!canvas.queryByRole("dialog")) {
      throw new Error("Expected date picker popover to be open");
    }
  },
};
