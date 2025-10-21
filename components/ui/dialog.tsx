"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/lib";
import { Button } from "@/components/ui/button";

/**
 * @description
 * `Dialog` 컴포넌트는 모달 대화 상자의 루트를 제어하며 열림 상태와 동작을 제공합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Root>} props - 다이얼로그 열림 제어 및 이벤트 핸들러를 포함한 속성입니다.
 * @returns {JSX.Element} 모달 상태를 관리하는 다이얼로그 루트를 반환합니다.
 *
 * @example
 * <Dialog open={open} onOpenChange={setOpen}>
 *   <DialogTrigger>열기</DialogTrigger>
 *   <DialogContent>내용</DialogContent>
 * </Dialog>
 */
function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

/**
 * @description
 * `DialogTrigger` 컴포넌트는 다이얼로그를 열기 위한 트리거 요소를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Trigger>} props - 트리거를 구성하는 속성입니다.
 * @returns {JSX.Element} 다이얼로그를 여는 버튼 또는 슬롯을 반환합니다.
 *
 * @example
 * <DialogTrigger asChild>
 *   <Button>열기</Button>
 * </DialogTrigger>
 */
function DialogTrigger({
  children,
  asChild,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return asChild ? (
    <DialogPrimitive.Trigger
      data-slot="dialog-trigger"
      {...props}
      children={children}
      asChild
    />
  ) : (
    <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} asChild>
      <Button children={children} />
    </DialogPrimitive.Trigger>
  );
}

/**
 * @description
 * `DialogPortal` 컴포넌트는 다이얼로그 콘텐츠를 포털로 렌더링해 DOM 트리 외부에 배치합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Portal>} props - 포털 렌더링을 제어하는 속성입니다.
 * @returns {JSX.Element} 포털 컨테이너를 반환합니다.
 */
function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

/**
 * @description
 * `DialogClose` 컴포넌트는 다이얼로그를 닫을 수 있는 버튼 또는 래퍼 역할을 수행합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Close>} props - 닫기 동작을 제어하는 속성입니다.
 * @returns {JSX.Element} 다이얼로그 닫기 요소를 반환합니다.
 *
 * @example
 * <DialogClose>닫기</DialogClose>
 */
function DialogClose({
  children,
  asChild,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return asChild ? (
    <DialogPrimitive.Close
      data-slot="dialog-close"
      {...props}
      asChild
      children={children}
    />
  ) : (
    <DialogPrimitive.Close data-slot="dialog-close" {...props} asChild>
      <Button children={children} variant="outline" />
    </DialogPrimitive.Close>
  );
}

/**
 * @description
 * `DialogOverlay` 컴포넌트는 다이얼로그 배경을 어둡게 처리하여 포커스를 강조합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Overlay>} props - 오버레이 스타일을 제어하는 속성입니다.
 * @returns {JSX.Element} 다이얼로그 배경 오버레이를 반환합니다.
 */
function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `DialogContent` 컴포넌트는 다이얼로그 내부 구조와 닫기 버튼 표시를 담당합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean; }} props - 콘텐츠 스타일과 닫기 버튼 표시 여부를 제어하는 속성입니다.
 * @returns {JSX.Element} 다이얼로그 본문을 렌더링하는 콘텐츠 요소를 반환합니다.
 *
 * @example
 * <DialogContent>
 *   <DialogHeader>
 *     <DialogTitle>제목</DialogTitle>
 *   </DialogHeader>
 * </DialogContent>
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
}) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

/**
 * @description
 * `DialogHeader` 컴포넌트는 다이얼로그 상단 영역을 구성하여 제목과 부가 설명을 정렬합니다.
 *
 * @param {React.ComponentProps<"div">} props - 헤더 영역의 속성을 정의하는 div props입니다.
 * @returns {JSX.Element} 다이얼로그 헤더 래퍼를 반환합니다.
 */
function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `DialogFooter` 컴포넌트는 다이얼로그 하단 액션 영역을 정렬합니다.
 *
 * @param {React.ComponentProps<"div">} props - 푸터 영역의 속성을 정의하는 div props입니다.
 * @returns {JSX.Element} 액션 버튼을 정렬하는 푸터 래퍼를 반환합니다.
 */
function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `DialogTitle` 컴포넌트는 다이얼로그 제목을 의미론적으로 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Title>} props - 제목 텍스트와 속성을 정의하는 props입니다.
 * @returns {JSX.Element} 다이얼로그 제목 요소를 반환합니다.
 */
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `DialogDescription` 컴포넌트는 다이얼로그 설명 텍스트를 표시합니다.
 *
 * @param {React.ComponentProps<typeof DialogPrimitive.Description>} props - 설명 텍스트와 속성을 정의하는 props입니다.
 * @returns {JSX.Element} 다이얼로그 설명 요소를 반환합니다.
 */
function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
