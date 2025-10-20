/*
 * Storybook stories for Spinner component.
 * Place this file alongside your Spinner component.
 * e.g. src/components/ui/spinner/Spinner.stories.tsx
 */

import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "@hk/weave-ui_v0_2_1";
import "@hk/weave-ui_v0_2_1/globals.css";

const meta: Meta<typeof Spinner> = {
  title: "v0.2.1/components/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    docs: { source: { type: "code" } },
  },
  argTypes: {
    className: {
      control: "text",
      description: "Additional Tailwind or custom classes",
    },
  },
  args: {
    className: "text-primary size-6",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

/** Default small spinner */
export const Default: Story = {};

/** Larger spinner example */
export const Large: Story = {
  args: {
    className: "text-blue-500 size-10",
  },
};

/** Spinner with custom color */
export const CustomColor: Story = {
  args: {
    className: "text-emerald-500 size-8",
  },
};

/** Multiple spinners inline */
export const MultipleInline: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Spinner className="text-primary size-4" />
      <Spinner className="text-blue-500 size-6" />
      <Spinner className="text-rose-500 size-8" />
    </div>
  ),
};
