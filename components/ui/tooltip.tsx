"use client";

import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

import { cn } from "@/lib";

/**
 * @description
 * `TooltipProvider` 컴포넌트는 툴팁 지연 시간과 동작을 전역으로 구성하는 Radix Provider 래퍼입니다.
 *
 * @param {React.ComponentProps<typeof TooltipPrimitive.Provider>} props - 지연 시간과 상호작용을 설정하는 속성입니다.
 * @returns {JSX.Element} 툴팁 컨텍스트를 제공하는 Provider를 반환합니다.
 */
function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

/**
 * @description
 * `Tooltip` 컴포넌트는 Provider와 Root를 함께 구성하여 간단히 툴팁을 사용할 수 있도록 합니다.
 *
 * @param {React.ComponentProps<typeof TooltipPrimitive.Root>} props - 툴팁 열림 상태를 제어하는 속성입니다.
 * @returns {JSX.Element} Provider로 감싼 툴팁 루트를 반환합니다.
 *
 * @example
 * <Tooltip>
 *   <TooltipTrigger>Hover</TooltipTrigger>
 *   <TooltipContent>정보</TooltipContent>
 * </Tooltip>
 */
function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

/**
 * @description
 * `TooltipTrigger` 컴포넌트는 툴팁을 열기 위한 트리거 요소를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof TooltipPrimitive.Trigger>} props - 트리거 동작을 정의하는 속성입니다.
 * @returns {JSX.Element} 툴팁을 여는 트리거 요소를 반환합니다.
 */
function TooltipTrigger({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/**
 * @description
 * `TooltipContent` 컴포넌트는 툴팁 본문과 화살표를 렌더링하며 애니메이션과 위치를 제어합니다.
 *
 * @param {React.ComponentProps<typeof TooltipPrimitive.Content>} props - 툴팁 위치와 스타일을 제어하는 속성입니다.
 * @returns {JSX.Element} 포털 기반의 툴팁 콘텐츠를 반환합니다.
 */
function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-foreground text-background animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs text-balance",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-foreground fill-foreground z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
