// stories/usePrevious.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
// 패키지 경로는 프로젝트에 맞춰 수정하세요.
import { usePrevious } from "@hk/weave-ui_v0_2_2";

type DemoBoxProps<T> = {
  label: string;
  current: T;
  compare?: (prev: T, next: T) => boolean;
  onChange?: (next: T) => void;
  renderControls?: (args: { setCurrent: (v: T) => void }) => React.ReactNode;
};

function DemoBox<T>({
  label,
  current,
  compare,
  onChange,
  renderControls,
}: DemoBoxProps<T>) {
  // compare는 선택적: 넘기면 훅에 전달, 아니면 기본(compare=엄격 동일) 사용
  const prev = compare ? usePrevious(current, compare) : usePrevious(current);

  return (
    <div className="space-y-2 border rounded-md p-3 max-w-xl">
      <div className="text-sm font-medium">{label}</div>
      <table className="text-sm border-collapse">
        <tbody>
          <tr>
            <td className="pr-2 opacity-70">current</td>
            <td>
              <code>{format(current)}</code>
            </td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">previous</td>
            <td>
              <code>{format(prev)}</code>
            </td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">changed?</td>
            <td>
              <b>{String(!Object.is(prev, current))}</b>
            </td>
          </tr>
        </tbody>
      </table>

      {renderControls?.({
        setCurrent: (v: T) => onChange?.(v),
      })}
    </div>
  );
}

function format(v: unknown) {
  if (typeof v === "object") return JSON.stringify(v, null, 2);
  return String(v);
}

/* ------------------------------ Stories ------------------------------ */

const meta: Meta = {
  title: "v0.2.2/hooks/usePrevious",
};
export default meta;

type Story = StoryObj;

/** 1) 숫자 카운터: 증가/감소 시 previous가 직전 값을 유지 */
export const Counter_Basic: Story = {
  name: "1) Counter (primitive)",
  render: () => {
    const [count, setCount] = React.useState(0);
    const [, setTick] = React.useState(0); // 부모 강제 리렌더용

    return (
      <div className="space-y-3">
        <DemoBox
          label="Primitive number"
          current={count}
          onChange={setCount}
          renderControls={({ setCurrent }) => (
            <div className="flex gap-2">
              <button
                className="border rounded px-2 py-1"
                onClick={() => setCurrent(count - 1)}
              >
                -1
              </button>
              <button
                className="border rounded px-2 py-1"
                onClick={() => setCurrent(count + 1)}
              >
                +1
              </button>
              <button
                className="border rounded px-2 py-1"
                onClick={() => setCurrent(0 as any)}
              >
                reset
              </button>
              <button
                className="border rounded px-2 py-1"
                onClick={() => setTick((t) => t + 1)}
              >
                Re-render parent (no change)
              </button>
            </div>
          )}
        />
        <p className="text-xs opacity-70">
          값이 바뀌지 않은 단순 리렌더에서는 <b>previous</b>가 그대로
          유지됩니다.
        </p>
      </div>
    );
  },
};

/** 2) 텍스트 입력: 이전 입력값이 어떻게 남는지 확인 */
export const Input_Text: Story = {
  name: "2) Text input (string)",
  render: () => {
    const [text, setText] = React.useState("hello");
    return (
      <div className="space-y-3">
        <DemoBox
          label="String value"
          current={text}
          onChange={setText}
          renderControls={() => (
            <input
              className="border rounded px-2 py-1 w-full"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="type something…"
            />
          )}
        />
        <p className="text-xs opacity-70">
          타이핑할 때마다 <b>previous</b>에는 직전 문자열이 들어갑니다.
        </p>
      </div>
    );
  },
};

/** 3) 객체 상태 + 커스텀 비교자: id만 같으면 "변경 아님" 처리 */
export const Object_With_CustomComparator: Story = {
  name: "3) Object with custom comparator (id-only)",
  render: () => {
    type User = { id: number; name: string };
    const [user, setUser] = React.useState<User>({ id: 1, name: "Alice" });

    // id만 같으면 변경 없는 것으로 간주
    const compareById = React.useCallback(
      (prev: User, next: User) => prev?.id === next?.id,
      []
    );

    return (
      <div className="space-y-3">
        <DemoBox<User>
          label="Object value (id-only equality)"
          current={user}
          compare={compareById}
          onChange={setUser}
          renderControls={() => (
            <div className="grid gap-2 md:grid-cols-2">
              <button
                className="border rounded px-2 py-1"
                onClick={() => setUser({ id: 1, name: "Bob" })}
              >
                same id(1), name → "Bob"
              </button>
              <button
                className="border rounded px-2 py-1"
                onClick={() => setUser({ id: 2, name: "Alice" })}
              >
                id → 2 (의미 있는 변경)
              </button>
            </div>
          )}
        />
        <p className="text-xs opacity-70">
          비교자를 넘기면 <b>변경 여부</b> 기준을 직접 정의할 수 있어요. 여기선{" "}
          <code>id</code> 같으면 이전값 유지로 간주합니다.
        </p>
      </div>
    );
  },
};

/** 4) 값은 그대로, 부모만 리렌더: previous가 유지되는지 확인 */
export const Parent_Rerender_NoChange: Story = {
  name: "4) Parent re-render without change",
  render: () => {
    const [obj, setObj] = React.useState({ a: 1, b: 2 });
    const [tick, setTick] = React.useState(0);

    return (
      <div className="space-y-3">
        <DemoBox
          label="Stable object (no change)"
          current={obj}
          onChange={setObj}
          renderControls={() => (
            <div className="flex gap-2">
              <button
                className="border rounded px-2 py-1"
                onClick={() => setTick((t) => t + 1)}
              >
                Re-render parent (tick={tick})
              </button>
              <button
                className="border rounded px-2 py-1"
                onClick={() => setObj({ a: obj.a + 1, b: obj.b })}
              >
                mutate value (a+1)
              </button>
            </div>
          )}
        />
        <p className="text-xs opacity-70">
          단순한 부모 리렌더만으로는 <b>previous</b>가 바뀌지 않습니다. 실제 값
          변경 시에만 업데이트돼요.
        </p>
      </div>
    );
  },
};
