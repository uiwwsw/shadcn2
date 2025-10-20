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
 * Compute the pagination range to render page items & ellipses.
 *
 * @param totalPages - Total number of pages (>=1)
 * @param currentPage - 1-based index of the current page
 * @param siblingCount - How many page items to show on each side of the current page
 * @returns Array of page numbers and the string "ellipsis" to render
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
 * Paginator
 *
 * 컨트롤드 페이징 컴포넌트.
 * - 렌더링은 shadcn 스타일 Pagination 프리미티브(@hk/weave-ui)를 사용
 * - 페이지 이동은 onPageChange 콜백으로 부모가 제어
 * - 필요 시 getHref로 의미 있는 링크를 제공(SSR/SEO/오른쪽 클릭 등)
 *
 * Usage:
 * ```tsx
 * const [page, setPage] = useState(1);
 * <Paginator
 *   totalPages={42}
 *   currentPage={page}
 *   onPageChange={(p) => setPage(p)}
 * />
 * ```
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
