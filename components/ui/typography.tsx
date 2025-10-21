/**
 * @description
 * `TypographyH1` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyH1 {...props} />
 */
function TypographyH1({ children }: { children?: React.ReactNode }) {
  return (
    <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
      {children}
    </h1>
  );
}
/**
 * @description
 * `TypographyH2` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyH2 {...props} />
 */
function TypographyH2({ children }: { children?: React.ReactNode }) {
  return (
    <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
      {children}
    </h2>
  );
}

/**
 * @description
 * `TypographyH3` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyH3 {...props} />
 */
function TypographyH3({ children }: { children?: React.ReactNode }) {
  return (
    <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
      {children}
    </h3>
  );
}
/**
 * @description
 * `TypographyH4` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyH4 {...props} />
 */
function TypographyH4({ children }: { children?: React.ReactNode }) {
  return (
    <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
      {children}
    </h4>
  );
}
/**
 * @description
 * `TypographyP` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyP {...props} />
 */
function TypographyP({ children }: { children?: React.ReactNode }) {
  return <p className="leading-7 [&:not(:first-child)]:mt-6">{children}</p>;
}
/**
 * @description
 * `TypographyBlockquote` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyBlockquote {...props} />
 */
function TypographyBlockquote({ children }: { children?: React.ReactNode }) {
  return (
    <blockquote className="mt-6 border-l-2 pl-6 italic">{children}</blockquote>
  );
}
/**
 * @description
 * `TypographyList` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyList {...props} />
 */
function TypographyList({ children }: { children?: React.ReactNode }) {
  return <ul className="my-6 ml-6 list-disc [&>li]:mt-2">{children}</ul>;
}
/**
 * @description
 * `TypographyInlineCode` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyInlineCode {...props} />
 */
function TypographyInlineCode({ children }: { children?: React.ReactNode }) {
  return (
    <code className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
      {children}
    </code>
  );
}
/**
 * @description
 * `TypographyLead` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyLead {...props} />
 */
function TypographyLead({ children }: { children?: React.ReactNode }) {
  return <p className="text-muted-foreground text-xl">{children}</p>;
}
/**
 * @description
 * `TypographyLarge` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyLarge {...props} />
 */
function TypographyLarge({ children }: { children?: React.ReactNode }) {
  return <div className="text-lg font-semibold"> {children}</div>;
}
/**
 * @description
 * `TypographySmall` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographySmall {...props} />
 */
function TypographySmall({ children }: { children?: React.ReactNode }) {
  return (
    <small className="text-sm leading-none font-medium"> {children}</small>
  );
}
/**
 * @description
 * `TypographyMuted` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {{ children?: React.ReactNode }} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <TypographyMuted {...props} />
 */
function TypographyMuted({ children }: { children?: React.ReactNode }) {
  return <p className="text-muted-foreground text-sm"> {children}</p>;
}
export {
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyP,
  TypographyBlockquote,
  TypographyList,
  TypographyInlineCode,
  TypographyLead,
  TypographyLarge,
  TypographySmall,
  TypographyMuted,
};
