// components/Select2.tsx
"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { cn } from "@/lib";

/** Select2에서 사용하는 옵션 타입 */
export type SelectOption = {
  /** 표시 라벨 */
  label: React.ReactNode;
  /** 고유 값 (Radix 제약상 string 권장) */
  value: string;
  /** 비활성 여부 */
  disabled?: boolean;
};

export type Select2Size = "sm" | "default";

export type Select2Props = {
  /**
   * @description 렌더링할 옵션 리스트
   * @example [{ label: "JavaScript", value: "js" }, { label: "TypeScript", value: "ts" }]
   */
  options: SelectOption[];
  /**
   * @description 제어형 값. 제공 시 컴포넌트는 제어형으로 동작합니다.
   */
  value?: string;
  /**
   * @description 비제어 초기값. `value`가 없을 때만 사용됩니다.
   */
  defaultValue?: string;
  /**
   * @description 값 변경 콜백. 제어형/비제어 모두 호출됩니다.
   */
  onChange?: (next: string) => void;
  /** 플레이스홀더 텍스트 */
  placeholder?: React.ReactNode;
  /** 전체 비활성 처리 */
  disabled?: boolean;
  /** 트리거 사이즈 */
  size?: Select2Size;
  /** 외부 className (트리거에 적용) */
  className?: string;
  /** Content 포지션 (Radix) */
  position?: "popper" | "item-aligned";
  /** Content에 전달할 className */
  contentClassName?: string;
};

/**
 * @description
 * `Select` 컴포넌트는 Radix 기반의 드롭다운으로, 옵션 배열을 받아 단일 값을 선택하도록 돕는 제어형/비제어형 셀렉터입니다.
 * 사이즈, 포지션, 비활성화 상태 등을 간단한 props로 제어할 수 있습니다.
 *
 * @param {Select2Props} props - 옵션 리스트와 제어 옵션 등을 포함한 속성 객체입니다.
 * @returns {JSX.Element} 트리거 버튼과 옵션 리스트가 포함된 셀렉트 UI를 반환합니다.
 *
 * @example
 * function Example() {
 *   const [value, setValue] = React.useState("js");
 *   return (
 *     <Select
 *       options={[
 *         { label: "JavaScript", value: "js" },
 *         { label: "TypeScript", value: "ts" },
 *       ]}
 *       value={value}
 *       onChange={setValue}
 *     />
 *   );
 * }
 */
export function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "선택",
  disabled,
  size = "default",
  className,
  position = "popper",
  contentClassName,
}: Select2Props) {
  // 비제어 상태 지원
  const [innerValue, setInnerValue] = React.useState<string | undefined>(
    value ?? defaultValue
  );

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : innerValue;

  const handleChange = React.useCallback(
    (next: string) => {
      if (!isControlled) setInnerValue(next);
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  return (
    <SelectPrimitive.Root
      value={currentValue}
      onValueChange={handleChange}
      disabled={disabled}
      data-slot="select2"
    >
      <SelectPrimitive.Trigger
        data-slot="select2-trigger"
        data-size={size}
        className={cn(
          "border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
          className
        )}
      >
        <SelectPrimitive.Value
          data-slot="select2-value"
          placeholder={placeholder}
        />
        <SelectPrimitive.Icon asChild>
          <ChevronDownIcon className="size-4 opacity-50" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          data-slot="select2-content"
          position={position}
          className={cn(
            "bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md",
            position === "popper" &&
              "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
            contentClassName
          )}
        >
          <SelectPrimitive.ScrollUpButton className="flex cursor-default items-center justify-center py-1">
            <ChevronUpIcon className="size-4" />
          </SelectPrimitive.ScrollUpButton>

          <SelectPrimitive.Viewport
            className={cn(
              "p-1",
              position === "popper" &&
                "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"
            )}
          >
            {options.map((opt) => (
              <SelectPrimitive.Item
                key={opt.value}
                value={opt.value}
                disabled={opt.disabled}
                className={cn(
                  "focus:bg-accent focus:text-accent-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                )}
              >
                <span className="absolute right-2 flex size-3.5 items-center justify-center">
                  <SelectPrimitive.ItemIndicator>
                    <CheckIcon className="size-4" />
                  </SelectPrimitive.ItemIndicator>
                </span>
                <SelectPrimitive.ItemText>{opt.label}</SelectPrimitive.ItemText>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>

          <SelectPrimitive.ScrollDownButton className="flex cursor-default items-center justify-center py-1">
            <ChevronDownIcon className="size-4" />
          </SelectPrimitive.ScrollDownButton>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
