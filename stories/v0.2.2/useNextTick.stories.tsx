// stories/useNextTick.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// 패키지 경로는 프로젝트에 맞게 수정하세요.
import { useNextTick } from "@hk/weave-ui_v0_2_2";

/** 간단한 로그 유틸 */
function useLog() {
  const [lines, setLines] = React.useState<string[]>([]);
  const log = React.useCallback((msg: string) => {
    setLines((ls) => [...ls, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  }, []);
  const clear = React.useCallback(() => setLines([]), []);
  return { lines, log, clear };
}

function LogPanel({ lines }: { lines: string[] }) {
  return (
    <pre className="text-xs border rounded p-2 max-h-48 overflow-auto bg-white/40">
      {lines.length ? lines.join("\n") : "— 로그 없음 —"}
    </pre>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
  1) Ordering: microtask 스케줄링 순서 (sync → nextTick)
────────────────────────────────────────────────────────────────────────── */

function OrderingDemo() {
  const { lines, log, clear } = useLog();
  const next = useNextTick<string, void>((msg) => log(`nextTick: ${msg}`));

  const run = () => {
    log("sync: A");
    void next("hello"); // microtask로 밀림
    log("sync: B");
  };

  return (
    <div className="space-y-3 max-w-xl">
      <div className="flex gap-2">
        <button className="border rounded px-2 py-1" onClick={run}>
          Run
        </button>
        <button className="border rounded px-2 py-1" onClick={clear}>
          Clear log
        </button>
      </div>
      <LogPanel lines={lines} />
      <p className="text-xs opacity-70">
        코드:
        <pre>
          {`
    log("sync: A");
    void next("hello"); // microtask로 밀림
    log("sync: B");
`}
        </pre>
      </p>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
  Storybook meta
────────────────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: "v0.2.2/hooks/useNextTick",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "다음 tick(이벤트 루프의 microtask)에 콜백을 예약하는 훅.",
          "- 동기 코드가 끝난 직후 실행 순서를 보장",
          "- `usePreservedCallback`으로 항상 최신 콜백을 실행",
          "- 파라미터 전달 및 `Promise` 반환(대기 가능)",
        ].join("\n"),
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Ordering: Story = {
  name: "1) Ordering (sync → nextTick)",
  render: () => <OrderingDemo />,
};
