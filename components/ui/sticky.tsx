import React from "react";

/**
 * @description
 * `Sticky` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{
  children: React.ReactNode;
  scrollY?: number;
  offsetTop?: number;
  offsetBottom?: number;
}} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <Sticky {...props} />
 */
function Sticky({
  children,
  scrollY,
  offsetTop,
  offsetBottom,
}: {
  children: React.ReactNode;
  scrollY?: number;
  offsetTop?: number;
  offsetBottom?: number;
}) {
  const scrollRef = React.useRef(0);
  const [floating, setFloating] = React.useState<
    "static" | "absolute" | "fixed"
  >("static");
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const innerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!wrapRef.current || !innerRef.current || scrollY === undefined) return;
    const wrapRect = wrapRef.current.getBoundingClientRect();
    const rect = innerRef.current.getBoundingClientRect();
    /**
     * 기준 로직:
     * - parentRect.top <= 0 이면 부모가 화면 위로 올라가 사라진 상태 → 고정
     * - parentRect.bottom <= rect.height 이하면 부모 영역이 끝나서 더 이상 고정 불가 → 해제
     */
    const isDown = scrollY - scrollRef.current > 0;
    if (isDown) {
      if (offsetTop !== undefined) {
        if (wrapRect.top <= offsetTop) {
          innerRef.current?.style.setProperty("top", `${offsetTop}px`);
          innerRef.current?.style.removeProperty("bottom");
          setFloating("fixed");
        } else if (wrapRect.top >= scrollY) setFloating("static");
      }
    } else {
      if (rect.y !== wrapRect.bottom) {
        setFloating("absolute");
        innerRef.current?.style.removeProperty("top");
        innerRef.current?.style.setProperty("bottom", `${wrapRect.bottom}px`);
        // console.log(wrapRect.bottom, scrollY);
      }
      //   if (offsetBottom !== undefined) {
      //     if (wrapRect.bottom <= (wrapRect.height || 0) + scrollY)
      //       setFloating("fixed");
      //     else if (wrapRect.bottom >= (wrapRect.height || 0) + scrollY)
      //       setFloating("static");
      //   }
    }

    scrollRef.current = scrollY;
  }, [scrollY]);
  return (
    <div
      ref={wrapRef}
      style={{
        position: "relative",
      }}
    >
      {React.isValidElement<
        React.HTMLAttributes<HTMLElement> & {
          ref?: React.RefObject<HTMLElement | null>;
        }
      >(children)
        ? React.cloneElement(children, {
            ...children.props,
            ref: innerRef,
            style: {
              ...children.props?.style,
              position: floating,
              zIndex: 1000,
            },
          })
        : children}
    </div>
  );
}
export { Sticky };
