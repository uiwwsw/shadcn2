import {
  RefObject,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * useElementBounding (single‑file, optimized)
 * ──────────────────────────────────────────────────────────────────────────────
 * - Zero deps: embeds `useEvent`, `useResizeObserver`, `getTargetElement`.
 * - Batches reads with rAF to avoid layout thrash on scroll/resize.
 * - Single `setState` to reduce re-renders.
 * - Safe for SSR (guards `window`).
 * - JSDoc typed API.
 */

/** Target element accepted by the hook. */
export type TargetLike<T extends Element = Element> =
  | T
  | null
  | undefined
  | RefObject<T | null>
  | (() => T | null | undefined);

/** Options to control behavior. */
export interface UseElementBoundingOptions {
  /** Reset values to 0 when element becomes unavailable. @default true */
  reset?: boolean;
  /** Attach window `resize` listener. @default true */
  windowResize?: boolean;
  /** Attach window `scroll` listener (passive). @default true */
  windowScroll?: boolean;
  /** Run an initial measurement on mount. @default true */
  immediate?: boolean;
  /**
   * Precision for change detection. Values are rounded to this decimal places
   * before comparing to avoid micro re-renders. Set 0 to disable rounding.
   * @default 2
   */
  precision?: number;
}

export interface UseElementBoundingReturn {
  height: number;
  bottom: number;
  left: number;
  right: number;
  top: number;
  width: number;
  x: number;
  y: number;
  update: () => void;
}

/** Default options */
const DEFAULTS: Required<
  Pick<
    UseElementBoundingOptions,
    "reset" | "windowResize" | "windowScroll" | "immediate" | "precision"
  >
> = {
  reset: true,
  windowResize: true,
  windowScroll: true,
  immediate: true,
  precision: 2,
};

/** Stable event callback hook (no deps required by consumers). */
function useEvent<T extends (...args: any[]) => any>(fn: T): T {
  const ref = useRef(fn);
  // keep latest
  useLayoutEffect(() => {
    ref.current = fn;
  });
  // stable wrapper
  return useCallback(((...args: any[]) => ref.current(...args)) as T, []);
}

/** Resolve various target input shapes to a concrete Element (or null). */
function getTargetElement<T extends Element = Element>(
  target: TargetLike<T>
): T | null {
  if (!target) return null;
  if (typeof target === "function") return (target() as T | null) ?? null;
  if ("current" in target)
    return ((target as RefObject<T>).current as T | null) ?? null;
  return target as T;
}

/** Minimal ResizeObserver hook (observes current target, cleans up on change). */
function useResizeObserver(target: TargetLike<Element>, onResize: () => void) {
  const onResizeRef = useEvent(onResize);
  const observerRef = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    const el = getTargetElement(target);
    if (!el || typeof window === "undefined" || !("ResizeObserver" in window))
      return;

    const ro = new ResizeObserver(() => onResizeRef());
    observerRef.current = ro;
    ro.observe(el);

    return () => {
      ro.disconnect();
      observerRef.current = null;
    };
    // `target` may be a ref object; we rely on React to update this effect when the ref instance changes.
  }, [target, onResizeRef]);
}

/** Round to N decimals (for stable comparisons). */
function round(value: number, decimals: number): number {
  if (decimals <= 0) return value;
  const f = Math.pow(10, decimals);
  return Math.round(value * f) / f;
}

/** Shallow compare rect numbers with rounding precision. */
function equalRect(
  a: DOMRectReadOnly | null,
  b: DOMRectReadOnly | null,
  precision: number
): boolean {
  if (!a || !b) return a === b;
  return (
    round(a.height, precision) === round(b.height, precision) &&
    round(a.bottom, precision) === round(b.bottom, precision) &&
    round(a.left, precision) === round(b.left, precision) &&
    round(a.right, precision) === round(b.right, precision) &&
    round(a.top, precision) === round(b.top, precision) &&
    round(a.width, precision) === round(b.width, precision) &&
    round(a.x ?? a.left, precision) === round(b.x ?? b.left, precision) &&
    round(a.y ?? a.top, precision) === round(b.y ?? b.top, precision)
  );
}

/**
 * useElementBounding — single-file export
 */
export function useElementBounding(
  target: TargetLike<Element>,
  options: UseElementBoundingOptions = {}
): UseElementBoundingReturn {
  const { reset, windowResize, windowScroll, immediate, precision } = {
    ...DEFAULTS,
    ...options,
  };

  const [state, setState] = useState(() => ({
    height: 0,
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    width: 0,
    x: 0,
    y: 0,
  }));

  const lastRectRef = useRef<DOMRectReadOnly | null>(null);
  const rafRef = useRef<number | null>(null);

  const measureNow = useEvent(() => {
    const el = getTargetElement(target);
    if (!el) {
      if (reset) {
        lastRectRef.current = null;
        setState({
          height: 0,
          bottom: 0,
          left: 0,
          right: 0,
          top: 0,
          width: 0,
          x: 0,
          y: 0,
        });
      }
      return;
    }

    const rect = el.getBoundingClientRect();
    if (equalRect(rect, lastRectRef.current, precision)) return; // nothing changed

    lastRectRef.current = rect;
    setState({
      height: rect.height,
      bottom: rect.bottom,
      left: rect.left,
      right: rect.right,
      top: rect.top,
      width: rect.width,
      x: rect.x ?? rect.left,
      y: rect.y ?? rect.top,
    });
  });

  const scheduleMeasure = useEvent(() => {
    if (typeof window === "undefined") return;
    if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      measureNow();
    });
  });

  // Observe element size changes
  useResizeObserver(target, scheduleMeasure);

  // Initial measure
  useEffect(() => {
    if (immediate) scheduleMeasure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [immediate, target]);

  // Window events (scroll/resize)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const opts: AddEventListenerOptions = { passive: true };
    if (windowScroll) window.addEventListener("scroll", scheduleMeasure, opts);
    if (windowResize) window.addEventListener("resize", scheduleMeasure, opts);

    return () => {
      if (windowScroll) window.removeEventListener("scroll", scheduleMeasure);
      if (windowResize) window.removeEventListener("resize", scheduleMeasure);
    };
  }, [scheduleMeasure, windowResize, windowScroll]);

  // Cleanup pending rAF on unmount
  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  const update = scheduleMeasure; // public API

  return { ...state, update } as const;
}

export type UseElementBounding = typeof useElementBounding;
