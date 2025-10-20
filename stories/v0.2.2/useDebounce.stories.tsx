// stories/useDebounce.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// ⬇️ 프로젝트 경로에 맞게 수정하세요
import { useDebounce } from "@hk/weave-ui_v0_2_2";

type DemoProps = {
  wait: number;
  leading?: boolean;
  trailing?: boolean;
};

function formatTime(ts: number) {
  const d = new Date(ts);
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  const ms = String(d.getMilliseconds()).padStart(3, "0");
  return `${mm}:${ss}.${ms}`;
}

const Demo: React.FC<DemoProps> = ({
  wait,
  leading = false,
  trailing = true,
}) => {
  const [input, setInput] = React.useState("");
  const [calls, setCalls] = React.useState<
    Array<{ at: number; payload: string }>
  >([]);
  const [keystrokes, setKeystrokes] = React.useState<
    Array<{ at: number; payload: string }>
  >([]);

  // 디바운스된 콜백: 호출될 때마다 로그 적재
  const debounced = useDebounce(
    (payload: string) => {
      setCalls((prev) => [{ at: Date.now(), payload }, ...prev].slice(0, 50));
    },
    wait,
    { leading, trailing }
  );

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setInput(v);
    setKeystrokes((prev) =>
      [{ at: Date.now(), payload: v }, ...prev].slice(0, 50)
    );
    debounced(v);
  };

  const cancelPending = () => debounced.cancel();
  const clearLogs = () => {
    setCalls([]);
    setKeystrokes([]);
  };

  return (
    <div className="max-w-xl space-y-3">
      <div className="space-y-2">
        <label className="block text-sm font-medium">Type here</label>
        <input
          className="w-full border rounded px-3 py-2"
          placeholder="빠르게 타이핑해보세요…"
          value={input}
          onChange={onChange}
        />
        <div className="flex gap-2">
          <button className="border rounded px-2 py-1" onClick={cancelPending}>
            Cancel pending
          </button>
          <button className="border rounded px-2 py-1" onClick={clearLogs}>
            Clear logs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <h4 className="font-semibold mb-1">Keystrokes (immediate)</h4>
          <ul className="text-sm border rounded p-2 h-48 overflow-auto">
            {keystrokes.map((k, i) => (
              <li key={i} className="py-0.5">
                <code>{formatTime(k.at)}</code> — <span>{k.payload}</span>
              </li>
            ))}
            {keystrokes.length === 0 && (
              <li className="opacity-60">No input yet</li>
            )}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-1">
            Debounced calls{" "}
            <span className="opacity-60">
              (wait={wait}ms, L:{String(leading)} / T:{String(trailing)})
            </span>
          </h4>
          <ul className="text-sm border rounded p-2 h-48 overflow-auto">
            {calls.map((c, i) => (
              <li key={i} className="py-0.5">
                <code>{formatTime(c.at)}</code> — <span>{c.payload}</span>
              </li>
            ))}
            {calls.length === 0 && (
              <li className="opacity-60">No debounced call yet</li>
            )}
          </ul>
        </div>
      </div>

      <p className="text-xs opacity-70">
        Tip: <b>leading=true</b>면 첫 타자에 즉시 1회 호출, 이후 대기 시간 동안
        추가 호출 억제.
        <br />
        <b>trailing=true</b>면 타이핑이 멈춘 뒤 마지막 값으로 1회 호출.
        <br />
        <b>Cancel pending</b>은 예약된 trailing 호출을 취소합니다.
      </p>
    </div>
  );
};

const meta: Meta<typeof Demo> = {
  title: "v0.2.2/hooks/useDebounce",
  component: Demo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "입력 이벤트를 디바운스하여 호출 비용을 줄입니다. `leading`/`trailing` 조합과 `cancel()` 동작을 직접 확인해보세요.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    wait: { control: { type: "number", min: 0, step: 50 } },
    leading: { control: "boolean" },
    trailing: { control: "boolean" },
  },
  args: {
    wait: 300,
    leading: false,
    trailing: true,
  },
};
export default meta;

type Story = StoryObj<typeof Demo>;

/** 1) 기본: trailing-only (검색 입력 최적화에 흔한 설정) */
export const BasicTrailing: Story = {
  name: "1) Trailing only",
  args: { wait: 300, leading: false, trailing: true },
};

/** 2) leading-only: 첫 키 입력에 즉시 호출되고, 타이핑 도중엔 추가 호출 억제 */
export const LeadingOnly: Story = {
  name: "2) Leading only",
  args: { wait: 300, leading: true, trailing: false },
};

/** 3) both: 첫 입력 즉시 1회 + 멈춘 후 마지막 값 1회 */
export const LeadingAndTrailing: Story = {
  name: "3) Leading + Trailing",
  args: { wait: 300, leading: true, trailing: true },
};
