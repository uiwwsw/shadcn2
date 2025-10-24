// stories/usePreservedReference.stories.tsx
import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { usePreservedReference } from "@uiwwsw/shadcn2";

type Box = { a: number; b?: number };

type DemoProps = {
  a?: number;
  b?: number;
  useCustomEqual?: boolean;
};

/** 참조 가시화용 ID */
const _ids = new WeakMap<object, number>();
let _nextId = 1;
function refIdOf(v: unknown): string {
  if (v === null) return "primitive:null";
  const t = typeof v;
  if (t !== "object" && t !== "function") return `primitive:${String(v)}`;
  const obj = v as object;
  if (!_ids.has(obj)) _ids.set(obj, _nextId++);
  return `ref#${_ids.get(obj)}`;
}

/** 값(=참조) 변경시에만 카운트 증가 */
const RenderProbe = React.memo(function RenderProbe({
  data,
  label,
  onValueChangeRender,
}: {
  data: unknown;
  label: string;
  onValueChangeRender?: () => void;
}) {
  React.useEffect(() => {
    onValueChangeRender?.();
  }, [data]);

  const prev = React.useRef<unknown>(data);
  const sameAsPrev = Object.is(prev.current, data);
  React.useEffect(() => void (prev.current = data), [data]);

  return (
    <div className="border rounded p-2">
      <div className="text-xs opacity-70">{label}</div>
      <div className="text-xs mb-1">
        id: <code>{refIdOf(data)}</code> · same as prev:{" "}
        <b>{String(sameAsPrev)}</b>
      </div>
      <pre className="text-xs whitespace-pre-wrap break-all">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
});

function RenderCountBox({ value, label }: { value: unknown; label: string }) {
  const [count, setCount] = React.useState(0);
  return (
    <div className="space-y-1">
      <RenderProbe
        data={value}
        label={label}
        onValueChangeRender={() => setCount((c) => c + 1)}
      />
      <div className="text-xs">
        Render count (by value/ref change): <b>{count}</b>
      </div>
    </div>
  );
}

function IdentityTable4({
  raw,
  refStatic,
  refEffect,
  preserved,
}: {
  raw: unknown;
  refStatic: unknown;
  refEffect: unknown;
  preserved: unknown;
}) {
  return (
    <table className="text-sm border-collapse w-full">
      <tbody>
        <tr>
          <td className="pr-2 opacity-70">raw id</td>
          <td>
            <code>{refIdOf(raw)}</code>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">useRef(no effect)</td>
          <td>
            <code>{refIdOf(refStatic)}</code>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">useRef(with effect)</td>
          <td>
            <code>{refIdOf(refEffect)}</code>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">preserved</td>
          <td>
            <code>{refIdOf(preserved)}</code>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">raw === refStatic</td>
          <td>
            <b>{String(Object.is(raw, refStatic))}</b>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">raw === refEffect</td>
          <td>
            <b>{String(Object.is(raw, refEffect))}</b>
          </td>
        </tr>
        <tr>
          <td className="pr-2 opacity-70">raw === preserved</td>
          <td>
            <b>{String(Object.is(raw, preserved))}</b>
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function Demo({ a = 1, b, useCustomEqual = false }: DemoProps) {
  const [tick, setTick] = React.useState(0);

  // 1️⃣ Raw: 매 렌더마다 새 객체
  const raw: Box = { a, ...(b !== undefined ? { b } : {}) };

  // 2️⃣ useRef(no effect): 초기 렌더에서만 raw를 저장
  const refStatic = React.useRef<Box>(raw);

  // 3️⃣ useRef(with effect): 매 렌더마다 raw로 동기화
  const refEffect = React.useRef<Box>(raw);
  React.useEffect(() => {
    refEffect.current = raw;
  });

  // 4️⃣ usePreservedReference: 값이 같으면 이전 참조 유지
  const equal = React.useCallback((x: Box, y: Box) => x.a === y.a, []);
  const preserved = usePreservedReference(
    raw,
    useCustomEqual ? equal : undefined
  );

  return (
    <div className="space-y-4 max-w-6xl">
      <table className="text-sm border-collapse">
        <tbody>
          <tr>
            <td className="pr-2 opacity-70">props.a</td>
            <td>{String(a)}</td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">props.b</td>
            <td>{b === undefined ? "undefined" : String(b)}</td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">useCustomEqual</td>
            <td>{String(useCustomEqual)}</td>
          </tr>
        </tbody>
      </table>

      <div className="flex gap-2">
        <button
          className="border rounded px-2 py-1"
          onClick={() => setTick((t) => t + 1)}
        >
          Re-render parent (tick={tick})
        </button>
      </div>

      <IdentityTable4
        raw={raw}
        refStatic={refStatic.current}
        refEffect={refEffect.current}
        preserved={preserved}
      />

      <div className="grid gap-3 md:grid-cols-4">
        <RenderCountBox value={raw} label="1️⃣ Raw (매 렌더 새 객체)" />
        <RenderCountBox
          value={refStatic.current}
          label="2️⃣ useRef(no effect, 최초값 고정)"
        />
        <RenderCountBox
          value={refEffect.current}
          label="3️⃣ useRef(with effect, 매번 대입)"
        />
        <RenderCountBox
          value={preserved}
          label="4️⃣ usePreservedReference (값 같으면 참조 유지)"
        />
      </div>

      <p className="text-xs opacity-70">
        <b>확인 방법:</b> a/b를 고정한 채 <b>Re-render parent</b>를 눌러보세요.
        <br />
        <b>Raw</b>는 매번 새 객체,
        <b>useRef(no effect)</b>는 최초 참조 유지,
        <b>useRef(with effect)</b>는 렌더마다 갱신되어 Raw와 동일한 불안정성,
        <b>usePreservedReference</b>는 값이 같으면 참조 유지해 리렌더를
        억제합니다.
      </p>
    </div>
  );
}

const meta: Meta<typeof Demo> = {
  title: "hooks/usePreservedReference",
  component: Demo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "### 4-way 비교",
          "1️⃣ Raw: 렌더마다 새 객체",
          "2️⃣ useRef(no effect): 최초 렌더 시 값만 기억",
          "3️⃣ useRef(with effect): 매 렌더마다 갱신, 참조 불안정",
          "4️⃣ usePreservedReference: 값이 같으면 참조 유지 → 리렌더 억제",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    a: { control: { type: "number" }, description: "박스 첫 번째 값" },
    b: {
      control: { type: "number" },
      description: "박스 두 번째 값(정의되지 않으면 비교에서 제외)",
    },
    useCustomEqual: { control: "boolean", description: "참이면 첫 번째 값만 비교" },
  },
};
export default meta;

type Story = StoryObj<typeof Demo>;
export const Basic: Story = {
  args: { a: 1, b: 2, useCustomEqual: false },
};
