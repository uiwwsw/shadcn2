import { Loader2Icon } from "lucide-react";

import { cn } from "@/lib";

/**
 * `Spinner` 컴포넌트는 로딩 상태를 시각적으로 나타내는 회전 아이콘을 렌더링합니다.
 */
/**
 * @description
 * `Spinner` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {React.ComponentProps<"svg">} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <Spinner {...props} />
 */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
