"use client";

import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

/**
 * @description
 * `AspectRatio` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {React.ComponentProps<typeof AspectRatioPrimitive.Root>} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <AspectRatio {...props} />
 */
function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />;
}

export { AspectRatio };
