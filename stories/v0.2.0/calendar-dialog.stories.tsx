// stories/calendar-dialog.stories.tsx
import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  CalendarDialog,
  CalendarDialogSingleProps,
  CalendarDialogRangeProps,
} from "@hk/weave-ui_v0_2_0";
import "@hk/weave-ui_v0_2_0/globals.css";
import type { DateRange } from "react-day-picker";

/**
 * CalendarDialog Stories
 * - 단일 컴포넌트(`mode: 'single' | 'range'`) 기준
 * - Controls 충돌 방지를 위해 공통 props만 제어하고,
 *   모드/모드별 전용 props는 각 스토리의 render에서 직접 지정
 */
const meta: Meta<typeof CalendarDialog> = {
  title: "v0.2.0/components/CalendarDialog",
  component: CalendarDialog,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "포털 기반 모달(Dialog) 안에서 캘린더를 표시합니다. `mode='single' | 'range'`, `closeOnSelect`를 지원합니다. 현재 스토리는 `mode`를 스토리별로 직접 지정해 타입 충돌을 방지합니다.",
      },
    },
  },
  tags: ["autodocs"],
  // 공통 props만 Controls 노출. 유니온 충돌 소지 있는 것들은 비활성화
  argTypes: {
    // union 분기 props는 스토리에서 직접 지정 (Controls 비활성화)
    mode: { table: { disable: true } },
    value: { table: { disable: true } },
    defaultValue: { table: { disable: true } },
    onChange: { table: { disable: true } },
    numberOfMonths: { table: { disable: true } },

    // 공통 props
    open: { control: false },
    onOpenChange: { control: false },
    trigger: { control: false, description: "커스텀 트리거 노드(asChild)" },
    triggerLabel: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
    confirmLabel: { control: "text" },
    closeLabel: { control: "text" },
    closeOnSelect: { control: "boolean" },
    showOutsideDays: { control: "boolean" },
    contentClassName: { control: "text" },
  },
};
export default meta;

/** Single / 기본(확인 버튼으로 확정) */
export const Single: StoryObj<CalendarDialogSingleProps> = {
  name: "Single / 기본(확인으로 확정)",
  args: {
    triggerLabel: "날짜 선택",
    showOutsideDays: true,
    contentClassName: "w-fit",
    closeOnSelect: false,
  },
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>();
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">
          선택: {date ? date.toLocaleDateString() : "없음"}
        </div>
        <button onClick={() => setDate(new Date())}>test</button>
        <CalendarDialog {...args} value={date} onChange={setDate} />
      </div>
    );
  },
};

/** Single / 선택 즉시 닫기(closeOnSelect) */
export const Single_CloseOnSelect: StoryObj<CalendarDialogSingleProps> = {
  name: "Single / 선택 즉시 닫기",
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>();
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">
          선택: {date ? date.toLocaleDateString() : "없음"}
        </div>
        <CalendarDialog
          {...args}
          trigger={<Button>날짜 선택(자동닫힘)</Button>}
          closeOnSelect
          value={date}
          onChange={setDate}
        />
      </div>
    );
  },
  args: {
    showOutsideDays: true,
    contentClassName: "w-fit",
  },
};

/** Range / 기본(두 달, 확인 버튼으로 확정) */
export const Range_Basic: StoryObj<CalendarDialogRangeProps> = {
  name: "Range / 기본(두 달 + 확인으로 확정)",
  render: (args) => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">
          {range?.from ? range.from.toLocaleDateString() : "—"} ~{" "}
          {range?.to ? range.to.toLocaleDateString() : "—"}
        </div>
        <CalendarDialog
          {...args}
          mode="range"
          triggerLabel="기간 선택"
          // range 전용 prop은 여기서만 사용
          numberOfMonths={2}
          value={range}
          onChange={setRange}
          contentClassName={
            args.contentClassName ?? "!max-w-fit max-h-full overflow-auto"
          }
        />
      </div>
    );
  },
  args: {
    showOutsideDays: true,
  },
};

/** Controlled / 외부에서 open 제어 (range 예시) */
export const Controlled_Open: StoryObj<CalendarDialogRangeProps> = {
  name: "제어형 / open 제어 (range)",
  render: (args) => {
    const [open, setOpen] = React.useState(false);
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="text-sm text-muted-foreground">
          {range?.from ? range.from.toLocaleDateString() : "—"} ~{" "}
          {range?.to ? range.to.toLocaleDateString() : "—"}
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setOpen(true)}>모달 열기</Button>
          <Button variant="outline" onClick={() => setOpen(false)}>
            모달 닫기
          </Button>
        </div>
        <CalendarDialog
          {...args}
          mode="range"
          open={open}
          onOpenChange={setOpen}
          triggerLabel="(제어형에서는 트리거 미사용)"
          numberOfMonths={2}
          value={range}
          onChange={setRange}
          contentClassName={
            args.contentClassName ?? "!max-w-fit max-h-full overflow-auto"
          }
        />
      </div>
    );
  },
  args: {
    showOutsideDays: true,
  },
};

/** Playground / 공통 props 실험용 (mode는 스토리에서 고정) */
export const Playground_Single: StoryObj<CalendarDialogSingleProps> = {
  name: "Playground / Single",
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>();
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">
          선택: {date ? date.toLocaleDateString() : "없음"}
        </div>
        <CalendarDialog
          {...args}
          mode="single"
          triggerLabel={args.triggerLabel ?? "날짜 선택"}
          title={args.title ?? "날짜 선택"}
          confirmLabel={args.confirmLabel ?? "확인"}
          closeLabel={args.closeLabel ?? "닫기"}
          value={date}
          onChange={setDate}
        />
      </div>
    );
  },
  args: {
    showOutsideDays: true,
    contentClassName: "w-fit",
    closeOnSelect: false,
  },
};

export const Playground_Range: StoryObj<CalendarDialogRangeProps> = {
  name: "Playground / Range",
  render: (args) => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="text-sm text-muted-foreground">
          {range?.from ? range.from.toLocaleDateString() : "—"} ~{" "}
          {range?.to ? range.to.toLocaleDateString() : "—"}
        </div>
        <CalendarDialog
          {...args}
          mode="range"
          triggerLabel="기간 선택"
          numberOfMonths={2}
          value={range}
          onChange={setRange}
          contentClassName={
            args.contentClassName ?? "!max-w-fit max-h-full overflow-auto"
          }
        />
      </div>
    );
  },
  args: {
    showOutsideDays: true,
  },
};
