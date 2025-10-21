"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { CircleIcon } from "lucide-react";

import { cn } from "@/lib";

/**
 * @description
 * `RadioGroup` 컴포넌트는 라디오 버튼들을 묶어 단일 선택을 제공하는 컨테이너입니다.
 *
 * @param {React.ComponentProps<typeof RadioGroupPrimitive.Root>} props - 라디오 그룹의 값과 동작을 제어하는 속성입니다.
 * @returns {JSX.Element} 라디오 항목을 배치하는 래퍼를 반환합니다.
 *
 * @example
 * <RadioGroup value={value} onValueChange={setValue}>
 *   <RadioGroupItem value="a" />
 *   <RadioGroupItem value="b" />
 * </RadioGroup>
 */
function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `RadioGroupItem` 컴포넌트는 `RadioGroup` 내부에서 사용할 수 있는 개별 라디오 버튼을 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof RadioGroupPrimitive.Item>} props - 라디오 항목의 값과 상태를 정의하는 속성입니다.
 * @returns {JSX.Element} 선택 가능한 라디오 버튼 요소를 반환합니다.
 */
function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "border-input text-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 aspect-square size-4 shrink-0 rounded-full border shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="relative flex items-center justify-center"
      >
        <CircleIcon className="fill-primary absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
