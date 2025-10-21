"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/lib";

/**
 * @description
 * `Label` 컴포넌트는 폼 컨트롤과 연결되는 텍스트 라벨을 렌더링하며 비활성화 상태 스타일을 지원합니다.
 *
 * @param {React.ComponentProps<typeof LabelPrimitive.Root>} props - 라벨 콘텐츠와 속성을 정의하는 Radix 라벨 props입니다.
 * @returns {JSX.Element} 연관된 폼 필드를 설명하는 라벨 요소를 반환합니다.
 *
 * @example
 * <Label htmlFor="email">이메일</Label>
 */
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

export { Label };
