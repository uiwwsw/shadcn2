import { useMemo, useState } from "react";

/**
 * 기본 값과 선택적 값을 관리하는 커스텀 훅입니다.
 *
 * 아래의 규칙을 따릅니다.
 * 1. 초기값인 default값 => 최초에 적용되는 값
 * 2. scope 값 => 컴포넌트 내부에서 개별 값
 * 3. 최우선 prop value 값 => prop에서 넘어온 value값, 가장 최우선.
 *
 * @template T - 값의 타입.
 * @param {T} defaultValue - 기본 값.
 * @param {T} [value] - optional 인 prop value 값.
 * @returns {[T, React.Dispatch<React.SetStateAction<T>>]} - 현재 값과 값을 설정하는 함수를 포함하는 배열.
 *
 * @example
 * const [currentValue, setValue] = useDefaultProp(10, 20);
 *
 * // currentValue는 20입니다.
 * console.log(currentValue);
 *
 * // 값 업데이트
 * setValue(30);
 *
 * // currentValue는 30입니다.
 * console.log(currentValue);
 */
export function useDefaultProp<T>(defaultValue: T, value?: T) {
  const [rawValue, setValue] = useState<T>(defaultValue);
  const currentValue = useMemo(
    () => (value === undefined ? rawValue : value),
    [rawValue, value]
  ); // null 허용하여 value 넘길때 빈값 처리 하기 위해
  return [currentValue, setValue, rawValue] as const;
}
