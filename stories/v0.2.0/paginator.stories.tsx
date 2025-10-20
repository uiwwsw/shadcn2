// src/components/ui/pagination/Paginator.stories.tsx
/**
 * Storybook 9 — useArgs는 데코레이터/스토리 함수 안에서만!
 * - 데코레이터가 useArgs로 currentPage를 갱신하고, onPageChange/getHref를 주입
 * - 각 스토리는 순수 args만 선언
 */

import type { Meta, StoryObj } from "@storybook/react";
import { userEvent, within, expect } from "storybook/test";
import { useArgs } from "storybook/preview-api";
// 라이브러리 경로에 맞게 조정하세요
import { Paginator, type PaginatorProps } from "@hk/weave-ui_v0_2_0";
import "@hk/weave-ui_v0_2_0/globals.css";

const meta = {
  title: "v0.2.0/components/Paginator",
  component: Paginator,
  // ✅ 데코레이터 내부에서만 useArgs 호출
  decorators: [
    (Story, context) => {
      const [{ currentPage, ...restArgs }, updateArgs] =
        useArgs<PaginatorProps>();

      const args: PaginatorProps = {
        // 스토리 설정 유지
        ...(restArgs as PaginatorProps),
        currentPage:
          (currentPage as number) ?? (context.args.currentPage as number),
        // 데모용 href(실제 라우팅은 프로젝트 상황에 맞게 교체)
        getHref: (p: number) => `?page=${p}`,
        // 클릭 시 스토리 args 동기화
        onPageChange: (p, e) => {
          updateArgs({ currentPage: p });
          // 외부에서 onPageChange를 넘겼다면 그대로 호출되도록 병합
          const userOnChange = (context.args as PaginatorProps).onPageChange;
          userOnChange?.(p, e);
        },
      };

      return <Story {...context} args={args} />;
    },
  ],
  parameters: {
    layout: "centered",
    docs: { source: { type: "code" } },
  },
  tags: ["autodocs"],
  argTypes: {
    totalPages: {
      control: { type: "number", min: 1, max: 200, step: 1 },
      description: "Total number of pages (>=1)",
    },
    currentPage: {
      control: { type: "number", min: 1, step: 1 },
      description: "Currently selected page (1-based)",
    },
    siblingCount: {
      control: { type: "number", min: 0, max: 5, step: 1 },
      description: "How many neighbors to show around the active page",
    },
    disableEdgeArrows: {
      control: { type: "boolean" },
      description: "Disable previous/next links at the edges",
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
    expect(afterNum).toBe(beforeNum + 1);
  },
};
