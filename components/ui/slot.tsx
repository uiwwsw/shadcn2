import {
  Children,
  createElement,
  isValidElement,
  PropsWithChildren,
  ReactNode,
  ReactElement,
} from "react";

type WithOptionalClassName = PropsWithChildren<{ className?: string }>;

/**
 * Slot 컴포넌트 생성기
 *
 * 특정 JSX 엘리먼트를 **슬롯처럼 재사용 가능하게 래핑**하는 고차 컴포넌트(HOC)입니다.
 * 주어진 자식 요소 중 동일한 엘리먼트 인스턴스를 찾아 그 안의 children을 교체하여 새롭게 반환합니다.
 *
 * @param {ReactNode} children - 교체 대상이 될 리액트 엘리먼트 (슬롯 역할).
 * @returns {(props: WithOptionalClassName) => ReactElement | null}
 *   - 외부에서 전달된 children 중 `children`과 일치하는 항목을 찾아 내부 children으로 교체한 새 컴포넌트를 반환합니다.
 *
 * @example
 * ```tsx
 * const MySlot = Slot(<Button className="primary"><SlotPlaceholder /></Button>);
 *
 * <MySlot>
 *   <div>Hello</div> // 이 div가 Button 내부로 들어갑니다.
 * </MySlot>
 * ```
 *
 * @note
 * - `children` 인자는 반드시 유효한 React 엘리먼트여야 합니다.
 * - 동일한 참조 비교(`===`)로 대상을 식별하기 때문에 `SlotPlaceholder`처럼 고정된 노드를 사용하는 것이 좋습니다.
 */
const Slot = (children: ReactNode): React.FC<WithOptionalClassName> =>
  /**
 * @description
 * `SlotComponent` 컴포넌트는 전달된 props를 기반으로 UI를 렌더링합니다.
 *
 * @param {WithOptionalClassName} props - 컴포넌트를 구성하는 속성입니다.
 * @returns {JSX.Element} 렌더링된 UI 요소를 반환합니다.
 *
 * @example
 * <SlotComponent {...props} />
 */
function SlotComponent(props: WithOptionalClassName): ReactElement | null {
    if (isValidElement<WithOptionalClassName>(children)) {
      const mergedChildren = Children.map(props.children, (child) =>
        child === children ? children.props.children : child
      );

      return createElement(children.type, {
        ...children.props,
        ...props,
        className: `${children.props.className ?? ""} ${props.className ?? ""}`,
        children: mergedChildren,
      });
    }

    return null;
  };

export { Slot };
