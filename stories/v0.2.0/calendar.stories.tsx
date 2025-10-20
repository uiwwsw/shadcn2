// stories/calendar.stories.tsx
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

// 👉 프로젝트 구조에 맞춰 하나만 남기고 나머지는 지우세요.
import { Calendar } from "@hk/weave-ui_v0_2_0";
import "@hk/weave-ui_v0_2_0/globals.css";

import { DateRange } from "react-day-picker";
// import { Calendar } from "@hk/weave-ui_v0_2_0"; // 배럴에서 export 한다면 이걸로

const meta: Meta<typeof Calendar> = {
  title: "v0.2.0/components/Calendar",
  component: Calendar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "react-day-picker 기반 Calendar 컴포넌트. 버튼/아이콘/스타일이 프로젝트 디자인 시스템과 맞춰져 있습니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    showOutsideDays: { control: "boolean" },
    buttonVariant: {
      control: "select",
      options: [
        "ghost",
        "default",
        "secondary",
        "outline",
        "destructive",
        "link",
      ],
    },
  },
  args: {
    showOutsideDays: true,
  },
};
export default meta;

type Story = StoryObj<typeof Calendar>;

/** 단일 날짜 선택 (Controlled) */
export const Single: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(undefined);
    return (
      <div style={{ padding: 12 }}>
        <Calendar {...args} mode="single" selected={date} onSelect={setDate} />
        <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>
          선택: {date ? date.toLocaleDateString() : "없음"}
        </div>
      </div>
    );
  },
};

/** 범위 선택 (start ~ end) */
export const Range: Story = {
  render: (args) => {
    const [range, setRange] = React.useState<DateRange | undefined>(undefined);
    return (
      <div style={{ padding: 12 }}>
        <Calendar
          {...args}
          mode="range"
          selected={range}
          onSelect={(r) => setRange(r)}
          numberOfMonths={2}
        />
        <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>
          {range?.from ? range.from.toLocaleDateString() : "—"} ~{" "}
          {range?.to ? range.to.toLocaleDateString() : "—"}
        </div>
      </div>
    );
  },
};

/** 두 달 보기 + 이전/다음 네비게이션 */
export const TwoMonths: Story = {
  args: {
    showOutsideDays: true,
  },
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(undefined);
    return (
      <Calendar
        {...args}
        mode="single"
        selected={date}
        onSelect={setDate}
        numberOfMonths={2}
      />
    );
  },
};

/** 요일/주차 헤더 보이기 (react-day-picker 기본 props 활용 예) */
export const WithWeekNumbers: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return (
      <Calendar
        {...args}
        mode="single"
        selected={date}
        onSelect={setDate}
        showWeekNumber
      />
    );
  },
};
