import { isDark } from "@/lib";
import { useRef, useEffect } from "react";

/**
 * Hook that attaches a ripple effect to a DOM element via ref.
 *
 * Usage:
 * const rippleRef = useRipple();
 * return <button ref={rippleRef}>Click Me</button>;
 */

export function useRipple<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.style.position = "relative";
    element.style.overflow = "hidden";

    const createRipple = (event: MouseEvent) => {
      // 배경색 얻기
      const bg = window.getComputedStyle(element).backgroundColor;

      // 밝기 판별
      const dark = isDark(bg);

      // 밝으면 어두운 ripple, 어두우면 밝은 ripple
      const rippleColor = dark
        ? "rgba(255, 255, 255, 0.04)" // 밝은 효과
        : "rgba(0, 0, 0, 0.04)"; // 어두운 효과

      const rect = element.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");

      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.position = "absolute";
      ripple.style.borderRadius = "50%";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.backgroundColor = rippleColor;
      ripple.style.transform = "scale(0)";
      ripple.style.animation = "ripple-animation 600ms linear";
      ripple.style.pointerEvents = "none";

      element.appendChild(ripple);

      ripple.addEventListener("animationend", () => {
        ripple.remove();
      });
    };

    element.addEventListener("mousedown", createRipple);
    return () => {
      element.removeEventListener("mousedown", createRipple);
    };
  }, []);

  return ref;
}
