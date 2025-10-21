"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, ToasterProps, toast } from "sonner";

/**
 * @description
 * `Toaster` 컴포넌트는 Sonner 토스트를 현재 테마에 맞춰 렌더링하는 래퍼입니다.
 *
 * @param {ToasterProps} props - 토스트 위치, 지속 시간 등 Sonner 설정을 전달하는 속성입니다.
 * @returns {JSX.Element} 현재 테마에 맞게 스타일링된 Sonner 토스터를 반환합니다.
 *
 * @example
 * <Toaster position="top-center" richColors />
 */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster, toast };
