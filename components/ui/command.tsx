"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "lucide-react";

import { cn } from "@/lib";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * @description
 * `Command` 컴포넌트는 CMDK 기반 커맨드 팔레트의 루트 컨테이너로, 검색 및 결과 영역을 감쌉니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive>} props - 커맨드 팔레트 동작과 스타일을 정의하는 속성입니다.
 * @returns {JSX.Element} 커맨드 팔레트를 위한 루트 요소를 반환합니다.
 *
 * @example
 * <Command>
 *   <CommandInput placeholder="Search" />
 * </Command>
 */
function Command({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `CommandDialog` 컴포넌트는 다이얼로그 안에 커맨드 팔레트를 표시하며 제목과 설명을 설정합니다.
 *
 * @param {React.ComponentProps<typeof Dialog> & { title?: string; description?: string; className?: string; showCloseButton?: boolean; }} props - 다이얼로그 속성과 커맨드 팔레트 설정을 포함한 속성입니다.
 * @returns {JSX.Element} 다이얼로그와 함께 동작하는 커맨드 팔레트 UI를 반환합니다.
 *
 * @example
 * <CommandDialog open={open} onOpenChange={setOpen}>
 *   <CommandInput />
 *   <CommandList />
 * </CommandDialog>
 */
function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string;
  description?: string;
  className?: string;
  showCloseButton?: boolean;
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn("overflow-hidden p-0", className)}
        showCloseButton={showCloseButton}
      >
        <Command className="[&_[cmdk-group-heading]]:text-muted-foreground **:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

/**
 * @description
 * `CommandInput` 컴포넌트는 커맨드 팔레트 상단 검색 입력과 아이콘을 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.Input>} props - 입력 동작과 placeholder를 정의하는 속성입니다.
 * @returns {JSX.Element} 검색 입력 필드를 반환합니다.
 */
function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-9 items-center gap-2 border-b px-3"
    >
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  );
}

/**
 * @description
 * `CommandList` 컴포넌트는 검색 결과 목록을 스크롤 가능한 영역으로 표시합니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.List>} props - 리스트 렌더링을 제어하는 속성입니다.
 * @returns {JSX.Element} 커맨드 아이템을 감싸는 리스트를 반환합니다.
 */
function CommandList({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `CommandEmpty` 컴포넌트는 검색 결과가 없을 때 표시할 안내 텍스트를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.Empty>} props - 빈 상태 메시지를 제어하는 속성입니다.
 * @returns {JSX.Element} 빈 상태 메시지 요소를 반환합니다.
 */
function CommandEmpty({
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="py-6 text-center text-sm"
      {...props}
    />
  );
}

/**
 * @description
 * `CommandGroup` 컴포넌트는 커맨드 아이템을 그룹화하여 헤딩과 함께 묶어줍니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.Group>} props - 그룹 헤더와 항목을 구성하는 속성입니다.
 * @returns {JSX.Element} 그룹화된 커맨드 섹션을 반환합니다.
 */
function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `CommandSeparator` 컴포넌트는 커맨드 그룹 사이를 구분하는 구분선을 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.Separator>} props - 구분선 스타일을 제어하는 속성입니다.
 * @returns {JSX.Element} 커맨드 섹션 사이에 배치되는 구분선을 반환합니다.
 */
function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("bg-border -mx-1 h-px", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `CommandItem` 컴포넌트는 커맨드 팔레트에서 선택 가능한 개별 항목을 표시합니다.
 *
 * @param {React.ComponentProps<typeof CommandPrimitive.Item>} props - 항목 내용과 선택 동작을 정의하는 속성입니다.
 * @returns {JSX.Element} 상호작용 가능한 커맨드 항목을 반환합니다.
 */
function CommandItem({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `CommandShortcut` 컴포넌트는 커맨드 항목의 단축키를 오른쪽에 표시합니다.
 *
 * @param {React.ComponentProps<"span">} props - 단축키 텍스트와 클래스명을 정의하는 속성입니다.
 * @returns {JSX.Element} 단축키 라벨을 반환합니다.
 */
function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "text-muted-foreground ml-auto text-xs tracking-widest",
        className
      )}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
