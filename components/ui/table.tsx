"use client";

import * as React from "react";

import { cn } from "@/lib";

/**
 * @description
 * `Table` 컴포넌트는 반응형 래퍼와 함께 HTML 테이블을 렌더링합니다.
 *
 * @param {React.ComponentProps<"table">} props - 표 콘텐츠와 속성을 정의하는 table props입니다.
 * @returns {JSX.Element} 스크롤 가능한 테이블 래퍼와 테이블 요소를 반환합니다.
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  );
}

/**
 * @description
 * `TableHeader` 컴포넌트는 테이블 헤더 영역을 렌더링합니다.
 *
 * @param {React.ComponentProps<"thead">} props - 헤더 행을 정의하는 thead props입니다.
 * @returns {JSX.Element} 테이블 헤더 섹션을 반환합니다.
 */
function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `TableBody` 컴포넌트는 테이블 본문 영역을 렌더링합니다.
 *
 * @param {React.ComponentProps<"tbody">} props - 데이터 행을 정의하는 tbody props입니다.
 * @returns {JSX.Element} 테이블 본문 섹션을 반환합니다.
 */
function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  );
}

/**
 * @description
 * `TableFooter` 컴포넌트는 테이블 하단 요약 영역을 렌더링합니다.
 *
 * @param {React.ComponentProps<"tfoot">} props - 푸터 행을 정의하는 tfoot props입니다.
 * @returns {JSX.Element} 테이블 푸터 섹션을 반환합니다.
 */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `TableRow` 컴포넌트는 호버 효과와 선택 상태 스타일이 포함된 테이블 행을 렌더링합니다.
 *
 * @param {React.ComponentProps<"tr">} props - 행 내용을 정의하는 tr props입니다.
 * @returns {JSX.Element} 스타일이 적용된 테이블 행을 반환합니다.
 */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `TableHead` 컴포넌트는 정렬된 헤더 셀을 렌더링합니다.
 *
 * @param {React.ComponentProps<"th">} props - 헤더 셀 내용을 정의하는 th props입니다.
 * @returns {JSX.Element} 스타일이 적용된 헤더 셀을 반환합니다.
 */
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `TableCell` 컴포넌트는 본문 셀을 렌더링합니다.
 *
 * @param {React.ComponentProps<"td">} props - 셀 내용을 정의하는 td props입니다.
 * @returns {JSX.Element} 테이블 본문 셀을 반환합니다.
 */
function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  );
}

/**
 * @description
 * `TableCaption` 컴포넌트는 표 하단의 설명 문구를 렌더링합니다.
 *
 * @param {React.ComponentProps<"caption">} props - 캡션 텍스트와 속성을 정의하는 caption props입니다.
 * @returns {JSX.Element} 테이블 설명을 반환합니다.
 */
function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
