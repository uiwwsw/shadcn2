import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "shadcn2";
import "shadcn2/globals.css";

/**
 * Storybook용 Sonner(Toast) 데모.
 * - Toaster를 데코레이터에서 1회만 마운트
 * - Controls로 position, duration, richColors, theme(dark) 토글
 * - 다양한 버튼 액션으로 toast API 체험
 */
const meta = {
  title: "components/Sonner",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Sonner 기반 토스트 알림으로, 위치와 지속 시간, 테마 등을 Storybook 컨트롤로 조정하며 다양한 토스트 API를 체험할 수 있습니다.",
      },
    },
  },
  argTypes: {
    position: {
      control: "select",
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ],
      description: "토스트 표시 위치",
      defaultValue: "top-right",
    },
    duration: {
      control: { type: "number", min: 500, max: 20000, step: 100 },
      description: "토스트 기본 지속시간(ms)",
      defaultValue: 3000,
    },
    richColors: {
      control: "boolean",
      description: "리치 컬러 사용 (성공/에러/경고 등 강조)",
      defaultValue: true,
    },
    expand: {
      control: "boolean",
      description: "멀티라인/긴 메시지 때 기본 확장",
      defaultValue: false,
    },
    closeButton: {
      control: "boolean",
      description: "각 토스트에 닫기 버튼 표시",
      defaultValue: true,
    },
    // 테마 토글: html.dark 클래스 제어
    dark: {
      control: "boolean",
      description: "Dark theme(html.dark) 토글",
      defaultValue: false,
    },
  },
  // 각 스토리 렌더 전후로 Toaster와 다크모드 상태를 세팅
  decorators: [
    (Story, ctx) => {
      const { args } = ctx;
      // dark 토글을 html에 직접 적용 (Storybook preview iframe 내부)
      useEffect(() => {
        const root = document.documentElement;
        args.dark ? root.classList.add("dark") : root.classList.remove("dark");
        return () => root.classList.remove("dark");
      }, [args.dark]);

      return (
        <>
          <Toaster {...args} />
          <div style={{ width: 420, maxWidth: "90vw" }}>
            <Story />
          </div>
        </>
      );
    },
  ],
} satisfies Meta<{
  position:
    | "top-left"
    | "top-center"
    | "top-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";
  duration: number;
  richColors: boolean;
  expand: boolean;
  closeButton: boolean;
  dark: boolean;
}>;

export default meta;

type Story = StoryObj<typeof Toaster>;

/** 공용 버튼 컴포넌트 (간단 스타일) */
function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 12px",
        borderRadius: 8,
        border: "1px solid var(--border-color, #dcdcdc)",
        background: "var(--bg-btn, #fff)",
        color: "var(--fg-btn, #111)",
        cursor: "pointer",
      }}
    />
  );
}

/** 기본 토스트 모음 */
export const Basic: Story = {
  name: "Basic",
  args: {
    position: "top-right",
    duration: 3000,
    richColors: true,
    expand: false,
    closeButton: true,
  },
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Button onClick={() => toast("Hello from Sonner!")}>toast()</Button>

      <Button
        onClick={() =>
          toast.success("Saved successfully", {
            description: "Your changes have been saved.",
          })
        }
      >
        toast.success
      </Button>

      <Button
        onClick={() =>
          toast.error("Something went wrong", {
            description: "Please try again.",
            action: {
              label: "Retry",
              onClick: () => toast("Retrying…"),
            },
          })
        }
      >
        toast.error + action
      </Button>

      <Button
        onClick={() =>
          toast.info("Heads up!", {
            description: "This is an info toast.",
          })
        }
      >
        toast.info
      </Button>

      <Button
        onClick={() =>
          toast.warning("Be careful", {
            description: "This is a warning toast.",
          })
        }
      >
        toast.warning
      </Button>
    </div>
  ),
};

/** Promise 상태를 토스트로 표시 */
export const WithPromise: Story = {
  name: "Promise / Async",
  args: {
    position: "top-right",
    duration: 3000,
    richColors: true,
    expand: false,
    closeButton: true,
  },
  render: () => {
    const fakeRequest = () =>
      new Promise<string>((resolve) =>
        setTimeout(() => resolve("All done!"), 1500)
      );

    return (
      <div style={{ display: "grid", gap: 12 }}>
        <Button
          onClick={() =>
            toast.promise(fakeRequest(), {
              loading: "Saving...",
              success: (m) => m ?? "Saved!",
              error: "Failed to save",
            })
          }
        >
          toast.promise
        </Button>
      </div>
    );
  },
};

/** 포지션/옵션 체감 */
export const PositionsAndOptions: Story = {
  args: {
    position: "bottom-center",
    duration: 3000,
    richColors: true,
    expand: true,
    closeButton: true,
  },
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Button onClick={() => toast("Bottom center with expand=true")}>
        Show toast
      </Button>
      <p style={{ opacity: 0.7, fontSize: 12 }}>
        Try changing <code>position</code>, <code>expand</code>,{" "}
        <code>duration</code> in Controls.
      </p>
    </div>
  ),
};

/** 리치 콘텐츠 (JSX) */
export const RichContent: Story = {
  args: {
    position: "top-center",
    duration: 5000,
    richColors: true,
    expand: true,
    closeButton: true,
  },
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Button
        onClick={() =>
          toast(
            <div style={{ display: "grid", gap: 4 }}>
              <strong style={{ fontWeight: 600 }}>New message</strong>
              <span>You have 1 unread message.</span>
            </div>,
            {
              description: "Click to open inbox",
              action: {
                label: "Open",
                onClick: () => toast("Opening inbox…"),
              },
            }
          )
        }
      >
        JSX content + action
      </Button>
    </div>
  ),
};

/** 다크 모드 프리뷰 */
export const DarkMode: Story = {
  name: "Dark Mode",
  args: {
    position: "top-right",
    duration: 3000,
    richColors: true,
    expand: false,
    closeButton: true,
  },
  render: () => (
    <div style={{ display: "grid", gap: 12 }}>
      <Button onClick={() => toast("Dark theme toast")}>Show toast</Button>
      <p style={{ opacity: 0.7, fontSize: 12 }}>
        Toggle the <code>dark</code> control to switch theme.
      </p>
    </div>
  ),
};
