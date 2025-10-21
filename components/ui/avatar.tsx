"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";

import { cn } from "@/lib";

/**
 * @description
 * `Avatar` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof AvatarPrimitive.Root>} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <Avatar {...props} />
 */
function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        "relative flex size-8 shrink-0 overflow-hidden rounded-full",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `AvatarImage` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof AvatarPrimitive.Image>} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <AvatarImage {...props} />
 */
function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `AvatarFallback` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof AvatarPrimitive.Fallback>} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <AvatarFallback {...props} />
 */
function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-muted flex size-full items-center justify-center rounded-full",
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
