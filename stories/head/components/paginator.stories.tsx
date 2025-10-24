// src/components/ui/pagination/Paginator.stories.tsx
/**
 * Storybook 9 — 데코레이터 내부에서만 스토리 args를 갱신!
 * - `context.updateArgs`로 currentPage를 동기화하고, onPageChange/getHref를 주입
 * - 각 스토리는 순수 args만 선언
 */

import type { Meta, StoryObj, StoryContext } from "@storybook/react";
import { userEvent, within } from "@storybook/testing-library";
// 라이브러리 경로에 맞게 조정하세요
import { Paginator, type PaginatorProps } from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";

const meta = {
  title: "components/Paginator",
  component: Paginator,
  // ✅ 데코레이터 내부에서만 context.updateArgs 접근
  decorators: [
    (Story, rawContext) => {
      const context = rawContext as StoryContext<PaginatorProps>;
      const { updateArgs } = context;
      const baseArgs = context.args as PaginatorProps;
      const initialArgs = context.initialArgs as PaginatorProps | undefined;

      const args: PaginatorProps = {
        ...baseArgs,
        currentPage: baseArgs.currentPage ?? initialArgs?.currentPage ?? 1,
        getHref: (p: number) => `?page=${p}`,
        onPageChange: (p, e) => {
          updateArgs?.({ currentPage: p });
          const userOnChange = baseArgs.onPageChange;
          userOnChange?.(p, e);
        },
      };

      return <Story {...context} args={args} />;
    },
  ],
  parameters: {
    layout: "centered",
    docs: {
      source: { type: "code" },
      description: {
        component:
          "Paginator는 총 페이지 수와 현재 페이지를 기반으로 이전/다음 화살표와 페이지 번호를 제공하는 제어형 페이지네이션 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    totalPages: {
      control: { type: "number", min: 1, max: 200, step: 1 },
      description: "전체 페이지 수(최소 1 이상)입니다.",
    },
    currentPage: {
      control: { type: "number", min: 1, step: 1 },
      description: "현재 선택된 페이지 번호(1부터 시작)입니다.",
    },
    siblingCount: {
      control: { type: "number", min: 0, max: 5, step: 1 },
      description: "활성 페이지 양옆에 표시할 페이지 수를 지정합니다.",
    },
    disableEdgeArrows: {
      control: { type: "boolean" },
      description: "처음과 마지막 페이지에서 이전/다음 화살표를 비활성화할지 여부입니다.",
    },
    // 데코레이터가 공급하므로 스토리 컨트롤에서는 숨김
    getHref: { table: { disable: true } },
    onPageChange: { action: "onPageChange", table: { category: "Events" } },
    ariaLabel: { control: "text" },
    className: { control: "text" },
  },
  args: {
    totalPages: 10,
    currentPage: 5,
    siblingCount: 1,
    disableEdgeArrows: true,
    ariaLabel: "Pagination",
  },
} satisfies Meta<typeof Paginator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const FewPages: Story = {
  args: { totalPages: 5, currentPage: 3, siblingCount: 1 },
};

export const ManyPages: Story = {
  args: { totalPages: 42, currentPage: 21, siblingCount: 2 },
};

export const NearStart: Story = {
  args: { totalPages: 12, currentPage: 2, siblingCount: 1 },
};

export const NearEnd: Story = {
  args: { totalPages: 12, currentPage: 11, siblingCount: 1 },
};

export const EdgesEnabled: Story = {
  args: {
    totalPages: 6,
    currentPage: 1,
    siblingCount: 1,
    disableEdgeArrows: false,
  },
};

/** 상호작용 테스트: Next 클릭 시 활성 페이지 +1 */
export const ClickNextOnce: Story = {
  args: { totalPages: 7, currentPage: 3 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const activeBefore = await canvas.findByRole("link", { current: "page" });
    const beforeNum = Number(activeBefore.textContent);
    const next = await canvas.findByRole("link", { name: /next/i });
    await userEvent.click(next);
    const activeAfter = await canvas.findByRole("link", { current: "page" });
    const afterNum = Number(activeAfter.textContent);
    if (afterNum !== beforeNum + 1) {
      throw new Error(
        `expected active page to increase by 1 but got ${afterNum} (before: ${beforeNum})`,
      );
    }
  },
};
