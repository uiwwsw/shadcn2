/*
 * Spinner 컴포넌트의 Storybook 예제 모음입니다.
 */

import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "shadcn2";
import "shadcn2/globals.css";

const meta: Meta<typeof Spinner> = {
  title: "components/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    docs: {
      source: { type: "code" },
      description: {
        component: "Spinner는 로딩 상태를 나타내는 회전 아이콘으로 색상과 크기를 자유롭게 조절할 수 있습니다.",
      },
    },
  },
  argTypes: {
    className: {
      control: "text",
      description: "추가 Tailwind 클래스나 사용자 정의 클래스를 지정합니다.",
    },
  },
  args: {
    className: "text-primary size-6",
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

/** 기본 크기의 스피너 */
export const Default: Story = {};

/** 더 큰 스피너 예시 */
export const Large: Story = {
  args: {
    className: "text-blue-500 size-10",
  },
};

/** 커스텀 색상 스피너 */
export const CustomColor: Story = {
  args: {
    className: "text-emerald-500 size-8",
  },
};

/** 서로 다른 크기의 스피너를 가로로 배치 */
export const MultipleInline: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Spinner className="text-primary size-4" />
      <Spinner className="text-blue-500 size-6" />
      <Spinner className="text-rose-500 size-8" />
    </div>
  ),
};
