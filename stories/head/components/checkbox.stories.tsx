import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Checkbox, Label } from "@uiwwsw/shadcn2";
import "@uiwwsw/shadcn2/globals.css";
import { CheckIcon } from "lucide-react";

const meta: Meta<typeof Checkbox> = {
  title: "components/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "체크박스는 단일 옵션의 선택 여부를 표시하며 비활성화 및 제어형 상태를 모두 지원합니다.",
      },
    },
  },
  argTypes: {
    checked: {
      control: "boolean",
      description: "체크 여부를 제어합니다.",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태로 만듭니다.",
    },
    onCheckedChange: {
      action: "changed",
      description: "체크 상태 변경 시 호출됩니다.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    checked: false,
    disabled: false,
  },
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);

    return (
      <div className="flex items-center gap-2">
        <Checkbox
          {...args}
          id="default"
          checked={checked}
          onCheckedChange={(v) => {
            setChecked(!!v);
            args.onCheckedChange?.(v);
          }}
        />
        <Label htmlFor="default">Remember me</Label>
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    checked: true,
    disabled: true,
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox {...args} id="disabled" />
      <Label htmlFor="disabled">Disabled checkbox</Label>
    </div>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="flex items-center gap-2">
        <Checkbox
          id="controlled"
          checked={checked}
          onCheckedChange={(v) => setChecked(!!v)}
        />
        <Label htmlFor="controlled">
          Controlled ({checked ? "Checked" : "Unchecked"})
        </Label>
      </div>
    );
  },
};

/* ------------------------------
 * ✅ 카드 선택 패턴 예시
 * - 카드 우상단 체크박스 + 선택 시 테두리/배경 변화
 * ------------------------------ */
export const CardSelectGrid: StoryObj = {
  name: "Card Select (with Checkbox)",
  parameters: { layout: "padded" },
  render: () => {
    type Item = { id: string; title: string; desc: string };
    const items: Item[] = [
      { id: "basic", title: "Basic Plan", desc: "For personal projects" },
      { id: "pro", title: "Pro Plan", desc: "For small teams" },
      { id: "enterprise", title: "Enterprise", desc: "For large orgs" },
    ];

    const [selected, setSelected] = React.useState<Record<string, boolean>>({});

    const toggle = (id: string, next: boolean) =>
      setSelected((s) => ({ ...s, [id]: next }));

    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => {
          const isOn = !!selected[it.id];
          return (
            <Label
              key={it.id}
              htmlFor={it.id}
              className={[
                "relative rounded-2xl border p-4 transition-all block",
                "hover:shadow-sm",
                isOn
                  ? "border-emerald-500/60 ring-2 ring-emerald-500/20 bg-emerald-50/40 dark:bg-emerald-950/20"
                  : "border-border/80",
              ].join(" ")}
            >
              <div className="absolute right-3 top-3">
                <Checkbox
                  id={it.id}
                  checked={isOn}
                  onCheckedChange={(v) => toggle(it.id, !!v)}
                  aria-label={`Select ${it.title}`}
                />
              </div>
              <div className="mb-2 text-base font-semibold">{it.title}</div>
              <div className="text-sm text-muted-foreground">{it.desc}</div>

              <div className="mt-4 flex items-center gap-2 text-xs">
                {isOn ? (
                  <>
                    <CheckIcon className="size-4 text-emerald-600" />
                    <span className="text-emerald-700 dark:text-emerald-300">
                      Selected
                    </span>
                  </>
                ) : (
                  <span className="opacity-60">Not selected</span>
                )}
              </div>
            </Label>
          );
        })}
      </div>
    );
  },
};
