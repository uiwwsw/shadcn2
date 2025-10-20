import { useEffect, useRef, useState, useCallback } from "react";

type Compare<T> = (a: T, b: T) => boolean;
type NotNullishValue = {};

function areDeeplyEqual<T extends NotNullishValue>(x: T, y: T) {
  return JSON.stringify(x, dateReplacer) === JSON.stringify(y, dateReplacer);
}
function dateReplacer(_k: string, v: any) {
  return v instanceof Date ? { $d: v.getTime() } : v;
}

/** 값이 '의미상 동일'하면 이전 참조를 재사용하여 안정 참조를 돌려준다 */
function useStableEqual<T>(
  value: T | undefined,
  isEqual: (a: T, b: T) => boolean
): T | undefined {
  const ref = useRef<T | undefined>(value);
  if (
    (ref.current === undefined && value === undefined) ||
    (ref.current !== undefined &&
      value !== undefined &&
      isEqual(ref.current, value))
  ) {
    // 이전 것과 의미상 동일 → 이전 참조 유지
  } else {
    ref.current = value;
  }
  return ref.current;
}

// 오버로드 유지
export function usePriorityState<T>(
  ...values: (T | undefined)[]
): readonly [T, React.Dispatch<React.SetStateAction<T>>];
export function usePriorityState<T>(
  ...args: [...values: (T | undefined)[], compare: Compare<T>]
): readonly [T, React.Dispatch<React.SetStateAction<T>>];

export function usePriorityState<T>(
  ...args: (T | undefined | Compare<T>)[]
): readonly [T, React.Dispatch<React.SetStateAction<T>>] {
  if (args.length === 0) {
    throw new Error("usePriorityState requires at least one value.");
  }

  const lastArg = args[args.length - 1] as unknown;
  const hasCompare = typeof lastArg === "function";
  const end = hasCompare ? args.length - 1 : args.length;

  // compare는 ref에 보관 (deps 제외)
  const compareRef = useRef<Compare<T>>(areDeeplyEqual as Compare<T>);
  if (hasCompare) compareRef.current = lastArg as Compare<T>;

  const getFirstDefined = () => {
    for (let i = 0; i < end; i++) {
      const v = args[i] as T | undefined;
      if (v !== undefined) return v as T;
    }
    return undefined;
  };
  const getLastDefined = () => {
    for (let i = end - 1; i >= 0; i--) {
      const v = args[i] as T | undefined;
      if (v !== undefined) return v as T;
    }
    return undefined;
  };

  // all-undefined 경고 (1회)
  const warned = useRef(false);
  if (!warned.current && getFirstDefined() === undefined) {
    console.warn("[usePriorityState] All provided values are undefined.");
    warned.current = true;
  }

  // 초기값: 앞에서 첫 defined (없으면 첫 인자)
  const [state, _setState] = useState<T>(() => {
    const first = getFirstDefined();
    return (first ?? args[0]) as T;
  });

  // 외부 setState도 동일값이면 참조 유지
  const setState: React.Dispatch<React.SetStateAction<T>> = useCallback(
    (updater) => {
      _setState((prev) => {
        const next =
          typeof updater === "function"
            ? (updater as (p: T) => T)(prev)
            : updater;
        return compareRef.current(prev, next) ? prev : next;
      });
    },
    []
  );

  // "뒤에서 첫 defined" 후보를 구하되, 의미상 동일하면 이전 참조 유지
  const latestValueRaw = getLastDefined();
  const latestValueStable = useStableEqual<T | undefined>(
    latestValueRaw,
    // T | undefined 비교기를 T 비교기로 확장
    (a, b) => compareRef.current(a as T, b as T)
  );

  // 후보가 '의미상' 바뀔 때만 동기화 (deps에 값 자체를 사용)
  useEffect(() => {
    if (latestValueStable === undefined) return;
    _setState((prev) =>
      compareRef.current(prev, latestValueStable) ? prev : latestValueStable
    );
  }, [latestValueStable]);

  return [state, setState] as const;
}
