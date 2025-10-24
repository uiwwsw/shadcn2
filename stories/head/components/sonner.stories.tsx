import React, { useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toaster, toast } from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";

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
      description: "토스트 기본 지속시간(밀리초)",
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
      description: "다크 모드 토글",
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
          toast.success("저장 완료", {
            description: "변경 사항이 저장되었습니다.",
          })
        }
      >
        toast.success
      </Button>

      <Button
        onClick={() =>
          toast.error("문제가 발생했습니다", {
            description: "다시 시도해주세요.",
            action: {
              label: "다시 시도",
              onClick: () => toast("다시 시도 중…"),
            },
          })
        }
      >
        toast.error + action
      </Button>

      <Button
        onClick={() =>
          toast.info("알림", {
            description: "정보 토스트 메시지입니다.",
          })
        }
      >
        toast.info
      </Button>

      <Button
        onClick={() =>
          toast.warning("주의", {
            description: "경고용 토스트 메시지입니다.",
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
        setTimeout(() => resolve("모두 완료되었습니다!"), 1500)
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
              <strong style={{ fontWeight: 600 }}>새 메시지</strong>
              <span>읽지 않은 메시지가 1개 있습니다.</span>
            </div>,
            {
              description: "인박스를 열려면 클릭하세요.",
              action: {
                label: "열기",
                onClick: () => toast("인박스를 여는 중…"),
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
      <Button onClick={() => toast("다크 테마 토스트")}>토스트 표시</Button>
      <p style={{ opacity: 0.7, fontSize: 12 }}>
        <code>dark</code> 컨트롤을 토글해 테마를 전환해보세요.
      </p>
    </div>
  ),
};
