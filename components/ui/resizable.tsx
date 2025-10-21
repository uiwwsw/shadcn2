"use client";

import * as React from "react";
import { GripVerticalIcon } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "@/lib";

/**
 * @description
 * `ResizablePanelGroup`는 여러 패널을 감싸는 컨테이너로, 가로/세로 방향에 따라 유연하게 배치되는 그룹 래퍼입니다.
 *
 * @param {React.ComponentProps<typeof ResizablePrimitive.PanelGroup>} props - 패널 그룹 동작을 제어하는 Radix 속성입니다.
 * @returns {JSX.Element} 리사이즈 가능한 패널 그룹 요소를 반환합니다.
 *
 * @example
 * <ResizablePanelGroup direction="horizontal">
 *   <ResizablePanel defaultSize={50} />
 *   <ResizableHandle withHandle />
 *   <ResizablePanel defaultSize={50} />
 * </ResizablePanelGroup>
 */
function ResizablePanelGroup({
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelGroup>) {
  return (
    <ResizablePrimitive.PanelGroup
      data-slot="resizable-panel-group"
      className={cn(
        "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `ResizablePanel`은 `ResizablePanelGroup` 내에서 사용할 수 있는 개별 패널 래퍼입니다.
 *
 * @param {React.ComponentProps<typeof ResizablePrimitive.Panel>} props - 패널의 크기 및 동작을 제어하는 속성입니다.
 * @returns {JSX.Element} 리사이즈 가능한 패널 요소를 반환합니다.
 */
function ResizablePanel({
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.Panel>) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />;
}

/**
 * @description
 * `ResizableHandle`은 패널 사이에서 드래그해 크기를 조절할 수 있는 핸들을 제공합니다.
 * 선택적으로 작은 핸들 UI를 렌더링해 사용성을 높일 수 있습니다.
 *
 * @param {React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & { withHandle?: boolean; }} props - 핸들 렌더링 및 옵션을 제어하는 속성입니다.
 * @returns {JSX.Element} 패널 사이에 배치되는 리사이즈 핸들을 반환합니다.
 *
 * @example
 * <ResizableHandle withHandle />
 */
function ResizableHandle({
  withHandle,
  className,
  ...props
}: React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean;
}) {
  return (
    <ResizablePrimitive.PanelResizeHandle
      data-slot="resizable-handle"
      className={cn(
        "bg-border focus-visible:ring-ring relative flex w-px items-center justify-center after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-hidden data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full data-[panel-group-direction=vertical]:after:left-0 data-[panel-group-direction=vertical]:after:h-1 data-[panel-group-direction=vertical]:after:w-full data-[panel-group-direction=vertical]:after:translate-x-0 data-[panel-group-direction=vertical]:after:-translate-y-1/2 [&[data-panel-group-direction=vertical]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="bg-border z-10 flex h-4 w-3 items-center justify-center rounded-xs border">
          <GripVerticalIcon className="size-2.5" />
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  );
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
