// stories/useTimeout.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// 패키지 경로는 프로젝트에 맞게 수정하세요.
import { useTimeout } from "@hk/weave-ui_v0_2_1";

/** 콘솔/화면 둘 다 찍는 간단한 로그 훅 */
function useLog() {
  const [lines, setLines] = React.useState<string[]>([]);
  const log = React.useCallback((msg: string) => {
    setLines((ls) => [...ls, `[${new Date().toLocaleTimeString()}] ${msg}`]);
    // eslint-disable-next-line no-console
    console.log("[useTimeout demo]", msg);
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
   1) Basic: delay(ms) 뒤 한 번 실행
   - delay와 메시지를 변경해가며 동작 확인
   - Unmount 시 타이머가 정리되는지 토글로 확인
────────────────────────────────────────────────────────────────────────── */

function BasicDemo() {
  const [mounted, setMounted] = React.useState(true);
  const [delay, setDelay] = React.useState(1500);
  const [message, setMessage] = React.useState("타임아웃 실행!");
  const { lines, log, clear } = useLog();

  return (
    <div className="space-y-3 max-w-xl">
      <div className="flex gap-2 flex-wrap items-center">
        <label className="text-sm">
          delay(ms):{" "}
          <input
            className="border rounded px-2 py-1 w-28"
            type="number"
            min={0}
            value={delay}
            onChange={(e) => setDelay(parseInt(e.target.value || "0", 10))}
          />
        </label>
        <label className="text-sm">
          message:{" "}
          <input
            className="border rounded px-2 py-1 w-56"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button
          className="border rounded px-2 py-1"
          onClick={() => setMounted((m) => !m)}
        >
          {mounted ? "Unmount" : "Mount"}
        </button>
        <button className="border rounded px-2 py-1" onClick={clear}>
          Clear log
        </button>
      </div>

      {mounted ? (
        <Runner label="BasicRunner" delay={delay} onFire={() => log(message)} />
      ) : (
        <div className="text-xs opacity-70">※ Unmounted</div>
      )}

      <LogPanel lines={lines} />
      <p className="text-xs opacity-70">
        delay/메시지를 바꾸면 새로운 타이머가 설정되고, Unmount 시엔 기존
        타이머가 자동으로 정리됩니다.
      </p>
    </div>
  );
}

function Runner({
  label,
  delay,
  onFire,
}: {
  label: string;
  delay: number;
  onFire: () => void;
}) {
  useTimeout(() => {
    onFire();
  }, delay);

  return (
    <div className="text-xs opacity-70">
      mounting <b>{label}</b>… (timeout: {delay}ms)
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   2) Sequence: 여러 useTimeout을 직렬로 배치
   - 예: 1s → 3s → 4.5s 순차 메시지
   - ❗ 핵심 수정: useTimeout을 호출하는 "컴포넌트"는 대문자로 시작해야 함
────────────────────────────────────────────────────────────────────────── */

function TimeoutDisplay({
  delay,
  text,
  onLog,
}: {
  delay: number;
  text: string;
  onLog: (s: string) => void;
}) {
  useTimeout(() => onLog(text), delay);
  return null;
}

function SequenceDemo() {
  const { lines, log, clear } = useLog();
  const [start, setStart] = React.useState(false);

  // 시작할 때마다 새 라운드
  React.useEffect(() => {
    if (!start) return;
    clear();
  }, [start, clear]);

  return (
    <div className="space-y-3 max-w-xl">
      <div className="flex gap-2">
        <button
          className="border rounded px-2 py-1"
          onClick={() => setStart((s) => !s)}
        >
          {start ? "Stop" : "Start"}
        </button>
        <button className="border rounded px-2 py-1" onClick={clear}>
          Clear log
        </button>
      </div>

      {start && (
        <>
          <TimeoutDisplay delay={1000} text="1️⃣ 준비 중…" onLog={log} />
          <TimeoutDisplay delay={3000} text="2️⃣ 거의 완료…" onLog={log} />
          <TimeoutDisplay delay={4500} text="3️⃣ 완료!" onLog={log} />
        </>
      )}

      <LogPanel lines={lines} />
      <p className="text-xs opacity-70">
        여러 개의 <code>useTimeout</code>을 배치하면 간단한 상태 흐름(스텝)을
        만들 수 있습니다.
      </p>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
   3) Reset on key: 의존성을 바꿔 타이머 재시작(리셋) 확인
   - key가 바뀔 때마다 새 타이머가 설정됨
────────────────────────────────────────────────────────────────────────── */

function ResetOnKeyDemo() {
  const { lines, log, clear } = useLog();
  const [key, setKey] = React.useState(0);
  const [delay, setDelay] = React.useState(1200);

  return (
    <div className="space-y-3 max-w-xl">
      <div className="flex gap-2 items-center flex-wrap">
        <button
          className="border rounded px-2 py-1"
          onClick={() => setKey((k) => k + 1)}
        >
          Reset key (key={key})
        </button>
        <label className="text-sm">
          delay(ms):{" "}
          <input
            className="border rounded px-2 py-1 w-28"
            type="number"
            min={0}
            value={delay}
            onChange={(e) => setDelay(parseInt(e.target.value || "0", 10))}
          />
        </label>
        <button className="border rounded px-2 py-1" onClick={clear}>
          Clear log
        </button>
      </div>

      <KeyedTimeout
        key={key}
        delay={delay}
        onFire={() => log(`key=${key} fired`)}
      />

      <LogPanel lines={lines} />
      <p className="text-xs opacity-70">
        key가 바뀌면 컴포넌트가 재마운트되어 타이머가 새로 시작됩니다.
      </p>
    </div>
  );
}

function KeyedTimeout({
  delay,
  onFire,
}: {
  delay: number;
  onFire: () => void;
}) {
  useTimeout(onFire, delay);
  return <div className="text-xs opacity-70">waiting {delay}ms…</div>;
}

/* ──────────────────────────────────────────────────────────────────────────
   Storybook 메타
────────────────────────────────────────────────────────────────────────── */

const meta: Meta = {
  title: "v0.2.1/hooks/useTimeout",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "지연 뒤 한 번 실행되는 `setTimeout`을 리액트 라이프사이클에 안전하게 연결하는 훅.",
          "- 마운트 해제 또는 delay/콜백 변경 시 자동 정리",
          "- 여러 개를 배치해서 간단한 단계형 UI 진행 상태 구현 가능",
          "- `usePreservedCallback` 덕분에 타이머 설정 이후에도 콜백은 항상 **최신 state**를 참조",
        ].join("\n"),
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Basic: Story = {
  name: "1) Basic (delay 후 실행)",
  render: () => <BasicDemo />,
};
export const Sequence: Story = {
  name: "2) Sequence (여러 타임아웃)",
  render: () => <SequenceDemo />,
};
export const ResetOnKey: Story = {
  name: "3) Reset on key (재시작)",
  render: () => <ResetOnKeyDemo />,
};
