import { usePreservedCallback } from "./usePreservedCallback";

export function useNextTick<J, T>(callback: (param?: J) => T) {
  const cb = usePreservedCallback(callback);
  const nextTick = usePreservedCallback((param?: J): Promise<T> => {
    return new Promise((resolve) => {
      const schedule =
        typeof queueMicrotask === "function"
          ? queueMicrotask
          : (fn: () => void) => Promise.resolve().then(fn);

      schedule(() => {
        resolve(cb(param));
      });
    });
  });

  return nextTick;
}
