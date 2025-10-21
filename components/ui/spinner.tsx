import { Loader2Icon } from "lucide-react";

import { cn } from "@/lib";

/**
 * `Spinner` 컴포넌트는 로딩 상태를 시각적으로 나타내는 회전 아이콘을 렌더링합니다.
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
