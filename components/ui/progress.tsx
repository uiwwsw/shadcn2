"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib";

/**
 * @description
 * `Progress` 컴포넌트는 진행률 값을 시각적으로 표현하는 막대형 UI를 제공합니다.
 *
 * @param {React.ComponentProps<typeof ProgressPrimitive.Root>} props - 현재 진행률과 스타일을 제어하는 속성입니다.
 * @returns {JSX.Element} 지정된 진행률을 애니메이션으로 표시하는 진행 막대를 반환합니다.
 *
 * @example
 * <Progress value={64} />
 */
function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "bg-primary/20 relative h-2 w-full overflow-hidden rounded-full",
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-primary h-full w-full flex-1 transition-all"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
