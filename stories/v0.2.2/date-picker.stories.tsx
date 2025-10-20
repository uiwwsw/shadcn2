/**
 * @file DatePicker.stories.tsx
 * @description CSF3 stories for the upgraded DatePicker.
 * - Covers default/controlled, min/max, disabled matchers, clear/today, locale, form integration, readOnly/disabled, and keep-open behavior
 * - Assumes Tailwind + shadcn/ui are already loaded in Storybook preview
 */

import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { within, userEvent } from "@storybook/testing-library";
import { expect } from "storybook/test";
import { ko } from "date-fns/locale";

// NOTE: adjust this import path to where your component lives.
import { DatePicker } from "@hk/weave-ui_v0_2_2";

const meta = {
  title: "v0.2.2/components/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
    controls: { expanded: true },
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

/** Default (Uncontrolled) */
export const Default: Story = {
  args: {
    defaultValue: null,
  },
};

/** Controlled: external state drives value */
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

/** With min/max and custom disabled matcher */
export const WithMinMaxAndDisabled: Story = {
  args: {
    minDate: new Date(2024, 0, 1),
    maxDate: new Date(2026, 11, 31),
    // disable weekends example
    isDateDisabled: (d: Date) => [0, 6].includes(d.getDay()),
    placeholder: "Weekdays only",
  },
};

/** Clear/Today controls + keep popover open toggle */
export const WithClearAndToday: Story = {
  args: {
    clearable: true,
    showToday: true,
    closeOnSelect: true,
  },
};

/** Keep popover open on select (closeOnSelect=false) */
export const KeepOpenOnSelect: Story = {
  args: {
    closeOnSelect: false,
    placeholder: "Stays open after select",
  },
};

/** Locale & formatting (Korean) */
export const LocaleKO: Story = {
  args: {
    locale: ko,
    formatStr: "PPP",
    placeholder: "날짜를 선택하세요",
  },
};

/** readOnly & disabled variants */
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

/** Form integration: hidden input posts yyyy-MM-dd */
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

/** Visual regression for clear button presence */
export const WithDefaultValueClearable: Story = {
  args: {
    defaultValue: new Date(),
    clearable: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // open popover
    await userEvent.click(canvas.getByRole("button", { name: /choose date/i }));
    expect(canvas.getByRole("dialog")).toBeTruthy();
  },
};
