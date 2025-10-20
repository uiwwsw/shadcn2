// stories/useLatestState.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { useArgs } from "storybook/preview-api";
import { useLatestState } from "@hk/weave-ui_v0_2_0";

type DemoProps = {
  value?: string;
  value2?: string;
  value3?: string;
};

function Demo(props: DemoProps) {
  // Storybook text control은 비우면 ''를 보냄 → props에 한해 undefined로 정규화(제어 해제)
  const v1 = props.value === "" ? undefined : props.value;
  const v2 = props.value2 === "" ? undefined : props.value2;
  const v3 = props.value3 === "" ? undefined : props.value3;

  // 순서: scope(내부 입력), value, value2, value3
  const [current, setCurrent] = useLatestState<string>(v1, v2, v3);

  // 승자 라벨 (설명용)
  const activeSource = React.useMemo(() => {
    if (v3 !== undefined && Object.is(current, v3)) return "value3 (prop)";
    if (v2 !== undefined && Object.is(current, v2)) return "value2 (prop)";
    if (v1 !== undefined && Object.is(current, v1)) return "value (prop)";
    return "scope (internal)";
  }, [current, v1, v2, v3]);

  return (
    <div className="space-y-3 max-w-xl">
      <table className="text-sm border-collapse">
        <tbody>
          <tr>
            <td className="pr-2 opacity-70">value</td>
            <td>{String(v1)}</td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">value2</td>
            <td>{String(v2)}</td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">value3</td>
            <td>{String(v3)}</td>
          </tr>
          <tr>
            <td className="pr-2 font-semibold">current (hook)</td>
            <td>{String(current)}</td>
          </tr>
          <tr>
            <td className="pr-2 font-semibold">winner</td>
            <td>{activeSource}</td>
          </tr>
        </tbody>
      </table>

      {/* 내부 입력: 외부 prop이 없거나 비워지면(scope가) 최신으로 승리 */}
      <div className="space-y-1">
        <label className="block text-sm font-medium">Type (internal)</label>
        <input
          className="border rounded px-2 py-1 w-full"
          value={current ?? ""}
          onChange={(e) => setCurrent(e.target.value)}
          placeholder="타이핑해보세요…"
        />
        <div className="flex gap-2">
          <button
            className="border rounded px-2 py-1"
            onClick={() => setCurrent("")}
          >
            clear scope (to "")
          </button>
        </div>
      </div>

      <p className="text-xs opacity-70">
        우선순위 규칙: <code>[scope, value, value2, value3]</code> —{" "}
        <b>업데이트 시</b>에는 뒤에서 첫 defined가 승리합니다(최근 소스 우선).
      </p>
    </div>
  );
}

const meta: Meta<typeof Demo> = {
  title: "v0.2.0/hooks/useLatestState",
  component: Demo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "### 설계 철학",
          "- **네이티브 `<input>`의 제어/비제어 개념**을 일반화한 훅.",
          "",
          "### 핵심 규칙",
          "1) 내부 입력(scope)과 외부 값(`value`, `value2`, `value3`)을 함께 받되,",
          "2) **업데이트 순간에는 뒤에서부터 첫 번째로 정의된 값**이 최신으로 승리,",
          "3) 외부 값이 비워지면(scope가) 주도권을 되찾음.",
        ].join("\n"),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text", description: "외부 제어값 1" },
    value2: { control: "text", description: "외부 제어값 2" },
    value3: { control: "text", description: "외부 제어값 3" },
  },
};
export default meta;

type Story = StoryObj<typeof Demo>;

/** 1) 내부만: 외부 props 없이 scope 입력이 최신값이 된다 */
export const Uncontrolled_Basic: Story = {
  name: "1) Scope only (no props)",
  args: {
    value: undefined,
    value2: undefined,
    value3: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: [
          "- 외부 props가 없으므로, 타이핑한 값(scope)이 최신으로 승리합니다.",
          "- 이후 props가 들어오면 뒤쪽 후보가 이기며 즉시 current가 바뀝니다.",
        ].join("\n"),
      },
    },
  },
  render: (args) => <Demo {...args} />,
};

/** 2) 제어형: 외부 value가 정의되면 항상 최신(뒤쪽)으로 승리 */
export const Controlled_Value: Story = {
  name: "2) Controlled (value wins)",
  args: {
    value: "외부가 주는 값",
    value2: undefined,
    value3: undefined,
  },
  render: (args) => {
    const [, setArgs] = useArgs();
    return (
      <div className="space-y-3">
        <Demo {...args} />
        <div className="flex gap-2">
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "A" })}
          >
            set value → "A"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "B" })}
          >
            set value → "B"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "" })}
          >
            clear value (→ undefined)
          </button>
        </div>
        <p className="text-xs opacity-70">
          `value`가 정의되면 뒤 후보라 항상 승리. 비우면(→ undefined) scope가
          즉시 주도권을 되찾습니다.
        </p>
      </div>
    );
  },
};

/** 3) props 클리어 흐름: 외부 값을 넣었다가 비우면 scope가 되찾는다 */
export const Props_Clear_Flow: Story = {
  name: "3) Props clear flow",
  args: {
    value: "start-from-prop",
    value2: undefined,
    value3: undefined,
  },
  render: (args) => {
    const [, setArgs] = useArgs();
    return (
      <div className="space-y-3">
        <Demo {...args} />
        <div className="flex gap-2">
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "P1" })}
          >
            set value → "P1"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "" })}
          >
            clear value (→ undefined)
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value2: "P2" })}
          >
            set value2 → "P2"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value2: "" })}
          >
            clear value2 (→ undefined)
          </button>
        </div>
        <p className="text-xs opacity-70">
          prop이 들어오면 그쪽이 승리, 비우면 scope가 다시 최신으로 승리합니다.
        </p>
      </div>
    );
  },
};

/** 4) 다중 소스: 뒤에 있는 값이 항상 최우선(정의되어 있으면) */
export const MultiSource_Priority: Story = {
  name: "4) Multi-source priority (value3 wins)",
  args: {
    value: "v1",
    value2: "v2",
    value3: "v3",
  },
  render: (args) => {
    const [, setArgs] = useArgs();
    return (
      <div className="space-y-3">
        <Demo {...args} />
        <div className="flex gap-2 flex-wrap">
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value3: "Z3" })}
          >
            set value3 → "Z3"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value3: "" })}
          >
            clear value3
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value2: "Z2" })}
          >
            set value2 → "Z2"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value2: "" })}
          >
            clear value2
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "Z1" })}
          >
            set value → "Z1"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ value: "" })}
          >
            clear value
          </button>
        </div>
        <p className="text-xs opacity-70">
          항상 <code>value3 &gt; value2 &gt; value &gt; scope</code> 순으로 “뒤
          후보가 승리”합니다.
        </p>
      </div>
    );
  },
};
