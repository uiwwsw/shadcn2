import { useCallback, useRef, useSyncExternalStore } from "react";

/**
 * useValue<T>
 * - 내부에 mutable ref를 두고 set/get 해도 **호스트 컴포넌트는 리렌더링되지 않음**
 * - 필요 시 구독 기반 스냅샷(`useSnapshot`)으로만 렌더링 유도
 *
 * @example
 * const count = useValue(0);
 * // 이 set은 컴포넌트를 리렌더링시키지 않음
 * count.set((n) => n + 1);
 *
 * // 값 변화를 반영해 렌더링하고 싶다면:
 * const n = count.useSnapshot(); // 이 컴포넌트만 변화에 반응
 *
 * // 외부(이벤트/interval)에서 업데이트하고, UI는 스냅샷을 쓰는 곳만 갱신되게 할 때 유용
 */
export function useValue<T>(initial: T) {
  // 실제 값을 들고 있는 ref (리렌더링과 무관)
  const ref = useRef<T>(initial);

  // 구독자 관리 (값이 바뀌면 콜백 호출)
  const listenersRef = useRef(new Set<() => void>());

  /** 현재 값을 읽기 (stable, no re-render) */
  const get = useCallback((): T => ref.current, []);

  /** 값 설정 (동일 값이면 no-op). updater 함수도 허용 */
  const set = useCallback((next: T | ((prev: T) => T)) => {
    const prev = ref.current;
    const value =
      typeof next === "function" ? (next as (p: T) => T)(prev) : next;
    // 값이 실제로 바뀌지 않았으면 아무 것도 하지 않음
    if (Object.is(prev, value)) return;
    ref.current = value;
    // 구독자에게 알림 (스냅샷 쓰는 컴포넌트만 리렌더)
    listenersRef.current.forEach((l) => l());
  }, []);

  /** 특정 콜백을 구독 (useSyncExternalStore에서 사용) */
  const subscribe = useCallback((listener: () => void) => {
    listenersRef.current.add(listener);
    return () => listenersRef.current.delete(listener);
  }, []);

  /**
   * 값 변화를 구독해 컴포넌트를 갱신하는 스냅샷 훅
   * - 이걸 호출한 컴포넌트만 값 변경에 반응해 리렌더링됩니다.
   */
  const useSnapshot = (): T => {
    // 서버/클라이언트 동일한 get을 사용 (3번째 인자: 서버 스냅샷)
    // 값이 바뀌면 subscribe로 알림을 받아 클라이언트에서만 리렌더
    return useSyncExternalStore(subscribe, get, get);
  };

  /** 값 초기화/교체가 자주 필요하면 reset도 제공 */
  const reset = useCallback(
    (value: T) => {
      set(value);
    },
    [set]
  );

  return { get, set, reset, subscribe, useSnapshot } as const;
}
