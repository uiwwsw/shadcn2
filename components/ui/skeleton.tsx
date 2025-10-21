import { cn } from "@/lib";

/**
 * @description
 * `Skeleton` 컴포넌트는 콘텐츠 로딩 중에 자리 표시자로 사용할 수 있는 단순한 블럭 애니메이션을 제공합니다.
 *
 * @param {React.ComponentProps<"div">} props - 스켈레톤의 크기, 모양을 제어하기 위한 div 속성입니다.
 * @returns {JSX.Element} 펄스 애니메이션이 적용된 사각형 요소를 반환합니다.
 *
 * @example
 * <Skeleton className="h-6 w-32" />
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
