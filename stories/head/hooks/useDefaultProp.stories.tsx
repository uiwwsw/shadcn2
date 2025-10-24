// stories/select.stories.tsx
import * as React from "react";
import type { Meta, StoryObj, StoryContext } from "@storybook/react";
import { useDefaultProp } from "@uiwwsw/shadcn2";
/**
 * 왜 useDefaultProp 인가?
 *
 * - 목표: **HTML <input> 과 동일한 사용성/규칙**을 훅 레벨에서 그대로 유지한다.
 *   즉, 가장 기본적인 DOM 컨트롤의 "제어형/비제어형" 규칙을 어기지 않는다.
 *
 * - 핵심 규칙(네이티브 input과 동일):
 *   1) **defaultValue**: 초기 "비제어(uncontrolled)" 값. 최초 마운트 시에만 적용된다.
 *      - 네이티브 input의 `defaultValue`와 동일하게, 중간에 바꿔도 이미 마운트된 값은 바뀌지 않는 게 기본이다.
 *      - 다만, 제품/문서 데모에서는 Remount로 초기화 시나리오를 보여줄 수 있다.
 *   2) **value**: 상위에서 내려주는 "제어(controlled)" 값.
 *      - value가 정의되면 내부 상태는 상위의 값과 동기화되고, 사용자의 입력은 onChange(setter)를 통해 상위로 올려야 한다.
 *   3) **제어/비제어 전환**: value를 `undefined`로 두면 비제어, 값을 주면 제어형으로 전환된다.
 *      - 이는 네이티브 input에서 value를 직접 관리할 때의 일반적인 패턴과 완전히 동일하다.
 *
 * - 우리가 이렇게 까다롭게 맞추는 이유:
 *   - “가장 기본이 되는 HTML 엘리먼트의 모델”을 그대로 가져오면, 팀원이 이미 알고 있는 정신 모델로
 *     컴포넌트를 학습/사용하게 만들 수 있다. (학습비용↓, 예측가능성↑)
 *   - 라이브러리/프레임워크/버전이 바뀌어도 DOM의 기본 원칙은 변하지 않는다. **기초 체력**이 된다.
 */

type DemoProps = {
  value?: string; // 제어형이면 상위가 관리하는 값
  defaultValue: string; // 비제어 초기값(네이티브 defaultValue와 동일한 개념)
};

function Demo(props: DemoProps) {
  // Storybook text control은 빈 입력을 ''로 보냄 → 여기서는 그대로 통과(문서에서 전환 규칙을 명시적으로 설명)
  const v = props.value === "" ? undefined : props.value;

  // useDefaultProp의 시그니처는 (defaultValue, value)
  const [value, setValue] = useDefaultProp(props.defaultValue, v);
  return (
    <div className="space-y-3">
      <table className="text-sm border-collapse">
        <tbody>
          <tr>
            <td className="pr-2 opacity-70">prop.value</td>
            <td>{String(v)}</td>
          </tr>
          <tr>
            <td className="pr-2 opacity-70">prop.defaultValue</td>
            <td>{String(props.defaultValue)}</td>
          </tr>
          <tr>
            <td className="pr-2 font-semibold">value (hook)</td>
            <td>{String(value)}</td>
          </tr>
        </tbody>
      </table>

      {/* 내부 입력 → 비제어일 땐 바로 반영, 제어형이면 상위가 setArgs로 바꿔줘야 함 */}
      <input
        className="border rounded px-2 py-1"
        type="text"
        placeholder="type to setValue"
        value={value ?? ""}
        onChange={(e) => setValue(e.target.value)}
      />

      <p className="text-xs opacity-70">
        이 데모는 <b>네이티브 input의 규칙</b>(defaultValue=초기값,
        value=제어형)을 그대로 반영합니다.
      </p>
    </div>
  );
}

/** 기본값 재적용(초기화) 시나리오를 보여주기 위한 래퍼: 네이티브에서도 Remount가 필요했던 맥락을 시각화 */
function Remounter({ children }: React.PropsWithChildren) {
  const [key, setKey] = React.useState(0);
  return (
    <div className="space-y-2">
      <div key={key}>{children}</div>
      <button
        className="border rounded px-2 py-1"
        onClick={() => setKey((k) => k + 1)}
      >
        Remount
      </button>
    </div>
  );
}

const meta: Meta<typeof Demo> = {
  title: "hooks/useDefaultProp",
  component: Demo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "### 설계 철학",
          "- **HTML `<input>`의 동작 원칙**을 그대로 따른다:",
          "  - `defaultValue`는 최초 마운트 시 값만 정한다.",
          "  - `value`가 주어지면 제어형으로 동작하며 상위 값이 단일 진실 소스가 된다.",
          "  - `value`를 `undefined`로 두면 비제어로 전환된다.",
          "",
          "### 왜 중요한가?",
          "- 팀원들이 이미 익숙한 DOM 모델과 일치하므로, 사용성/예측가능성이 높아진다.",
          "- **가장 기본적인 규칙을 어기지 않음**으로써, 상태 꼬임/경계 조건 버그를 크게 줄인다.",
          "- 기초가 단단해야 컴포넌트가 커져도 유지보수가 쉽다.",
        ].join("\n"),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: { control: "text", description: "상위 제어값 (정의되면 제어형)" },
    defaultValue: { control: "text", description: "초기값 (비제어 전용)" },
  },
};
export default meta;

type Story = StoryObj<typeof Demo>;

/** 1) 비제어: defaultValue만 넘기고, 내부 입력으로 업데이트 */
export const Uncontrolled_Basic: Story = {
  name: "1) Uncontrolled (defaultValue only)",
  args: {
    value: undefined,
    defaultValue: "디폴트벨류만 있음",
  },
  parameters: {
    docs: {
      description: {
        story: [
          "**네이티브 input과 동일:**",
          "- `defaultValue`는 최초 마운트 시 내부값을 설정한다.",
          "- 이후 사용자의 타이핑은 **내부 상태**만 바꾼다(비제어).",
          "- 상위가 `value`를 주지 않는 한, 내부가 진실 소스이다.",
        ].join("\n"),
      },
    },
  },
  render: (args) => <Demo {...args} />,
};

/** 2) defaultValue가 중간에 업데이트될 때 (훅이 반영하면 즉시, 아니면 Remount 버튼으로 재초기화) */
export const DefaultValue_Changes: Story = {
  name: "2) defaultValue mid-update",
  args: {
    value: undefined,
    defaultValue: "초기 default",
  },
  parameters: {
    docs: {
      description: {
        story: [
          "**기본 규칙:** 네이티브 input의 `defaultValue`처럼, 중간 변경은 보통 즉시 반영되지 않는다.",
          "- 이미 마운트된 비제어 입력은 내부 상태가 진실이므로, **Remount** 해야 새로운 default가 적용된다.",
          "- 제품 요구사항에 따라 훅이 중간 반영을 지원한다면, setArgs만으로도 즉시 반영될 수 있다.",
          "- 이 스토리는 두 경우를 모두 설명하기 위해 Remount 버튼을 제공한다.",
        ].join("\n"),
      },
    },
  },
  render: (args, rawContext) => {
    const context = rawContext as StoryContext<DemoProps>;
    const setArgs = (next: Partial<DemoProps>) => {
      context.updateArgs?.(next);
    };
    return (
      <div className="space-y-3">
        <Remounter>
          <Demo {...args} />
        </Remounter>

        <div className="flex gap-2">
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ defaultValue: "변경된 default (A)" })}
          >
            set defaultValue → "변경된 default (A)"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ defaultValue: "변경된 default (B)" })}
          >
            set defaultValue → "변경된 default (B)"
          </button>
          <button
            className="border rounded px-2 py-1"
            onClick={() => setArgs({ defaultValue: "" })} // (문서용) 빈 문자열은 그대로 전달
          >
            clear defaultValue
          </button>
        </div>

        <p className="text-xs opacity-70">
          기본값은 <b>초기화 시점</b>에만 유효하다는 DOM 규칙을 시각화합니다.
        </p>
      </div>
    );
  },
};

/** 3) 제어형: 외부에서 value를 갱신 (Controls 또는 버튼으로 setArgs) */
export const Controlled_Value_Changes: Story = {
  name: "3) Controlled (value updates)",
  args: {
    value: "외부가 주는 값",
    defaultValue: "무시될 수 있음(제어형)",
  },
  parameters: {
    docs: {
      description: {
        story: [
          "**네이티브 input과 동일:** `value`가 정의되면 제어형.",
          "- 내부 입력은 즉시 반영되지 않고, 상위가 `value`를 바꿀 때 동기화된다.",
          "- `value`를 `undefined`로 만들면 비제어로 전환되어 내부가 다시 진실 소스가 된다.",
        ].join("\n"),
      },
    },
  },
  render: (args, rawContext) => {
    const context = rawContext as StoryContext<DemoProps>;
    const setArgs = (next: Partial<DemoProps>) => {
      context.updateArgs?.(next);
    };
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
            onClick={() => setArgs({ value: "" })} // 문서 데모: '' → 여기서는 undefined처럼 취급 설명
          >
            clear value (→ undefined)
          </button>
        </div>

        <p className="text-xs opacity-70">
          제어형에서는 상위가 단일 진실 소스입니다. 비우면(→ undefined) 비제어로
          전환됩니다.
        </p>
      </div>
    );
  },
};
