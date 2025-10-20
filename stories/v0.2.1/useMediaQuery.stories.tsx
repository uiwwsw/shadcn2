// stories/useMediaQuery.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// 프로젝트 경로에 맞춰 수정하세요.
import { useMediaQuery } from "@hk/weave-ui_v0_2_1";

/* ──────────────────────────────────────────────────────────────────────────
   공통 UI
────────────────────────────────────────────────────────────────────────── */

function Pill({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
        ok ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"
      }`}
    >
      {label}
    </span>
  );
}

function Card({ children }: React.PropsWithChildren) {
  return <div className="border rounded-md p-3 bg-white/50">{children}</div>;
}

/* ──────────────────────────────────────────────────────────────────────────
   1) Basic: 쿼리를 고정해서 match 여부 확인
────────────────────────────────────────────────────────────────────────── */

function BasicDemo() {
  // 노치북 등에서 바로 체감되도록 비교적 널리 쓰는 쿼리
  const isNarrow = useMediaQuery("(max-width: 768px)");
  const isRetina = useMediaQuery(
    "(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)"
  );

  return (
    <div className="space-y-3 max-w-2xl">
      <Card>
        <div className="text-sm font-medium mb-1">현재 상태</div>
        <div className="flex gap-2 flex-wrap">
          <Pill ok={isNarrow} label="(max-width: 768px)" />
          <Pill ok={isRetina} label="Retina(고해상도)" />
        </div>
      </Card>

      <Card>
        <div className="text-xs opacity-70">
          브라우저의 **가로 폭**을 바꿔보거나, **줌/디스플레이** 설정에 따라
          Retina 감지가 어떻게 변하는지 확인하세요.
        </div>
      </Card>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   2) Playground: 쿼리를 입력해 즉석 테스트
────────────────────────────────────────────────────────────────────────── */

function PlaygroundDemo() {
  const [query, setQuery] = React.useState("(max-width: 600px)");
  const matches = useMediaQuery(query);

  return (
    <div className="space-y-3 max-w-2xl">
      <Card>
        <label className="text-sm block mb-2">
          Media Query
          <input
            className="mt-1 border rounded px-2 py-1 w-full"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="예: (prefers-color-scheme: dark)"
          />
        </label>

        <div className="text-sm">
          현재:{" "}
          <Pill
            ok={matches}
            label={matches ? "matches = true" : "matches = false"}
          />
        </div>
      </Card>

      <Card>
        <div className="text-xs opacity-70">
          예시:
          <code className="ml-1">(prefers-reduced-motion: reduce)</code>,
          <code className="ml-1">(orientation: portrait)</code>,
          <code className="ml-1">(min-width: 1024px)</code>
        </div>
      </Card>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   3) UI 반응 예시: 브레이크포인트에 따라 카드 레이아웃 변경
────────────────────────────────────────────────────────────────────────── */

function ResponsiveCardsDemo() {
  const isWide = useMediaQuery("(min-width: 1024px)");

  return (
    <div className="space-y-3 max-w-4xl">
      <Card>
        <div className="text-sm mb-2">
          레이아웃:{" "}
          <Pill
            ok={isWide}
            label={isWide ? "wide ≥ 1024px" : "narrow < 1024px"}
          />
        </div>

        <div className={`grid gap-3 ${isWide ? "grid-cols-3" : "grid-cols-1"}`}>
          {["Alpha", "Bravo", "Charlie"].map((t) => (
            <div key={t} className="border rounded p-3">
              <div className="font-medium">{t}</div>
              <div className="text-xs opacity-70">
                {isWide ? "3열 카드 레이아웃" : "1열 카드 레이아웃"}
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="text-xs opacity-70">
          창 너비를 키워 3열/1열 전환을 확인하세요.
        </div>
      </Card>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   Storybook meta
────────────────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: "v0.2.1/hooks/useMediaQuery",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "`MatchMedia`를 감싼 `useMediaQuery` 훅의 실사용 데모들입니다.",
          "- **Basic**: 자주 쓰는 쿼리 매치 여부 표시",
          "- **Playground**: 쿼리를 입력해 즉석 테스트",
          "- **SSR-like**: 초기 계산 스킵 및 `defaultValue`로 시작하는 패턴",
          "- **Responsive Cards**: 실제 UI 레이아웃 전환 예시",
        ].join("\n"),
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Basic: Story = { name: "1) Basic", render: () => <BasicDemo /> };
export const Playground: Story = {
  name: "2) Playground",
  render: () => <PlaygroundDemo />,
};

export const ResponsiveCards: Story = {
  name: "3) Responsive cards",
  render: () => <ResponsiveCardsDemo />,
};
