// src/components/ui/pagination/Paginator.tsx

import React, { MouseEvent, useMemo } from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

/**
 * @description
 * 총 페이지 수와 현재 페이지를 기반으로 페이지 버튼과 생략 기호를 순서대로 계산합니다.
 * UI에서 필요한 페이지 번호 또는 "ellipsis" 토큰 배열을 반환해 렌더링 로직을 단순화합니다.
 *
 * @param {number} totalPages - 전체 페이지 수입니다. 최소 1 이상이어야 합니다.
 * @param {number} currentPage - 1부터 시작하는 현재 페이지 위치입니다.
 * @param {number} siblingCount - 현재 페이지 양옆에 표시할 페이지 수입니다.
 * @returns {Array<number | "ellipsis">} 페이지 버튼 또는 생략 기호로 구성된 배열을 반환합니다.
 *
 * @example
 * const range = getPaginationRange(10, 5, 1);
 * // [1, "ellipsis", 4, 5, 6, "ellipsis", 10]
 */
export function getPaginationRange(
  totalPages: number,
  currentPage: number,
  siblingCount: number
): Array<number | "ellipsis"> {
  const totalNumbers = siblingCount * 2 + 5; // first, last, current, 2*siblings
  if (totalPages <= totalNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = leftSibling > 2; // need an ellipsis after first page
  const showRightEllipsis = rightSibling < totalPages - 1; // need an ellipsis before last page

  const range: Array<number | "ellipsis"> = [];

  // Always include first page
  range.push(1);

  if (showLeftEllipsis) range.push("ellipsis");

  // Middle range
  for (let i = leftSibling; i <= rightSibling; i++) {
    if (i !== 1 && i !== totalPages) range.push(i);
  }

  if (showRightEllipsis) range.push("ellipsis");

  // Always include last page
  if (totalPages > 1) range.push(totalPages);

  return range;
}

/**
 * Callback fired when a page is selected.
 */
export type OnPageChange = (page: number, event?: MouseEvent) => void;

export interface PaginatorProps {
  /** Total number of pages to render. */
  totalPages: number;
  /** Currently selected page (1-based). */
  currentPage: number;
  /** How many neighbors to show around the active page. @default 1 */
  siblingCount?: number;
  /** Disable prev/next at the ends. @default true */
  disableEdgeArrows?: boolean;
  /**
   * Optional href builder for each page.
   * If omitted, a URL will be derived from the current location (if available).
   */
  getHref?: (page: number) => string;
  /**
   * Called when the user clicks a page/arrow.
   * Use this to update `currentPage` in your parent component.
   */
  onPageChange?: OnPageChange;
  /** Accessible label for the pagination landmark. @default "Pagination" */
  ariaLabel?: string;
  /** Optional className to style the root Pagination. */
  className?: string;
}

/**
 * @description
 * `Paginator` 컴포넌트는 총 페이지 수와 현재 페이지를 기반으로 페이지 네비게이션을 제어형으로 렌더링합니다.
 * `onPageChange`를 통해 부모 컴포넌트에서 상태를 제어하면서 접근성 있는 페이지 이동 UI를 제공합니다.
 *
 * @param {PaginatorProps} props - 페이지 범위, 현재 페이지, 링크 생성기 등의 동작을 제어하는 속성입니다.
 * @returns {JSX.Element} 페이지 버튼과 이전/다음 버튼을 포함한 페이지네이션 영역을 반환합니다.
 *
 * @example
 * function Example() {
 *   const [page, setPage] = useState(1);
 *   return (
 *     <Paginator
 *       totalPages={12}
 *       currentPage={page}
 *       onPageChange={(next) => setPage(next)}
 *     />
 *   );
 * }
 */
const Paginator: React.FC<PaginatorProps> = ({
  totalPages,
  currentPage,
  siblingCount = 1,
  disableEdgeArrows = true,
  getHref,
  onPageChange,
  ariaLabel = "Pagination",
  className,
}) => {
  // 안전 가드: totalPages 최소 1 보장, currentPage 범위 클램프
  const safeTotal = Math.max(1, Math.floor(totalPages || 1));
  const safeCurrent = Math.min(
    Math.max(1, Math.floor(currentPage || 1)),
    safeTotal
  );

  const pages = useMemo(
    () =>
      getPaginationRange(
        safeTotal,
        safeCurrent,
        Math.max(0, Math.floor(siblingCount))
      ),
    [safeTotal, safeCurrent, siblingCount]
  );

  // 기본 href 빌더: 현재 URL 기반으로 ?page=N 세팅
  const href = (page: number) => {
    if (getHref) return getHref(page);
    try {
      const url = new URL(
        typeof window !== "undefined"
          ? window.location.href
          : "http://localhost/"
      );
      url.searchParams.set("page", String(page));
      return url.toString();
    } catch {
      // SSR 등 window 없는 환경 대비
      return `?page=${page}`;
    }
  };

  const handleClick = (e: MouseEvent, page: number) => {
    // 링크 네비게이션은 막고 컨트롤드로 부모에 알림
    e.preventDefault();
    onPageChange?.(page, e);
  };

  const prevDisabled = disableEdgeArrows && safeCurrent <= 1;
  const nextDisabled = disableEdgeArrows && safeCurrent >= safeTotal;

  const goPrev = () => Math.max(1, safeCurrent - 1);
  const goNext = () => Math.min(safeTotal, safeCurrent + 1);

  return (
    <Pagination aria-label={ariaLabel} className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={href(goPrev())}
            aria-disabled={prevDisabled}
            onClick={(e) => !prevDisabled && handleClick(e, goPrev())}
          />
        </PaginationItem>

        {pages.map((p, idx) => (
          <PaginationItem key={`${p}-${idx}`}>
            {p === "ellipsis" ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink
                href={href(p)}
                isActive={p === safeCurrent}
                aria-label={`Go to page ${p}`}
                onClick={(e) => handleClick(e, p)}
              >
                {p}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={href(goNext())}
            aria-disabled={nextDisabled}
            onClick={(e) => !nextDisabled && handleClick(e, goNext())}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export { Paginator };
