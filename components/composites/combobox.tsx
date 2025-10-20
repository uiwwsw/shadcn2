"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useDefaultProp } from "@/hooks/useDefaultProp";
import { useElementBounding } from "@/hooks/useElementBounding";

/** 공통 옵션/표시 관련 props */
interface CommonProps {
  options?: { label: string; value: string }[];
  placeholder?: string;
  emptyText?: string;
  className?: string;
  /** 팝오버가 닫힐 때 호출(옵션) – multiple/single 공통 */
  onClose?: () => void;
}

/** 단일 모드 */
interface SingleProps {
  /** multiple=false 또는 생략 → 단일 모드 */
  mode?: "single";
  /** 제어형 값 */
  value?: string;
  /** 비제어형 초기값 */
  defaultValue?: string;
  /** 변경 콜백: string 또는 비선택(undefined) */
  onSelect?: (value?: string) => void;
}

/** 다중 모드 */
interface MultipleProps {
  /** multiple=true → 다중 모드 */
  mode: "multi";
  maxLength?: number;
  /** 제어형 값 */
  value?: string[];
  /** 비제어형 초기값 */
  defaultValue?: string[];
  /** 변경 콜백: string[] 또는 비선택(undefined) */
  onSelect?: (value?: string[]) => void;
}
type ComboboxProps = CommonProps & (SingleProps | MultipleProps);
type ComboboxSingleProps = CommonProps & SingleProps;
type ComboboxMultipleProps = CommonProps & MultipleProps;
function Combobox(props: ComboboxSingleProps): React.JSX.Element;
function Combobox(props: ComboboxMultipleProps): React.JSX.Element;
/**
 * Combobox
 *
 * - `multiple` 판별자로 단일/다중 모드를 타입 안전하게 지원합니다.
 * - 내부 상태 표현은 항상 `string[]` 로 정규화하여 UI 로직을 공통 처리합니다.
 * - 외부 API는 단일 모드에서 `onSelect(value: string)`,
 *   다중 모드에서 `onSelect(values: string[])` 를 사용합니다.
 *
 * @remarks
 * - `value`, `defaultValue`는 단일/다중에 따라 `string | string[]` 형태이며,
 *   내부에서는 배열 형태로만 관리합니다.
 * - `onClose`는 Popover 가 닫힐 때 호출됩니다.
 */
function Combobox(props: ComboboxProps) {
  const {
    mode = "single",
    options,
    placeholder = "선택해주세요.",
    emptyText = "검색 결과가 없습니다.",
    className,
    onClose,
    value,
    defaultValue,
    onSelect,
  } = props;
  const maxLength = (props as ComboboxMultipleProps)?.maxLength;
  const isMultiple = mode !== "single";
  // 내부 상태는 항상 배열로 정규화
  const [shake, setShake] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = useDefaultProp<string[]>(
    // default (uncontrolled)
    isMultiple
      ? (defaultValue as string[] | undefined) ?? []
      : defaultValue
      ? [defaultValue as string]
      : [],
    // controlled
    isMultiple
      ? (value as string[] | undefined)
      : value
      ? [value as string]
      : undefined
  );

  // Popover 닫힐 때 상위 onClose 알림
  React.useEffect(() => {
    if (!open) onClose?.();
  }, [open, onClose]);

  /** 버튼 width 측정을 위한 ref/rect */
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const rect = useElementBounding(triggerRef);

  /** 버튼 라벨 텍스트: 선택된 라벨을 ', ' 로 조인 */
  const labelText = React.useMemo(() => {
    if (inner && inner.length) {
      return options
        ?.filter((opt) => inner.includes(opt.value))
        .map((opt) => opt.label)
        .join(", ");
    }
    return placeholder;
  }, [inner, options, placeholder]);

  /**
   * 옵션 선택 핸들러
   * - multiple: toggle 방식으로 배열 업데이트 후 onSelect(values[]) 호출
   * - single: 단일값 설정 후 onSelect(value) 호출 + Popover 닫기
   */
  const handleSelect = React.useCallback(
    (v: string) => {
      if (isMultiple) {
        const base = inner ?? [];
        let next = base.includes(v)
          ? base.filter((x) => x !== v)
          : [...base, v];
        if (maxLength !== undefined) {
          if (next.length > maxLength) setShake(true);

          next = next.slice(0, maxLength);
        }
        setInner(next);
        (onSelect as ComboboxMultipleProps["onSelect"])?.(next);
      } else {
        const next = v;
        setInner([next]);
        (onSelect as ComboboxSingleProps["onSelect"])?.(next);
        setOpen(false);
      }
    },
    [isMultiple, inner, onSelect, setInner, maxLength]
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          ref={triggerRef}
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("justify-between", className)}
        >
          <span
            className={cn(
              "truncate",
              !(inner && inner.length) && "text-placeholder"
            )}
          >
            {labelText}
          </span>
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="p-0" style={{ width: rect?.width }}>
        <Command>
          <CommandInput placeholder={placeholder} className="h-9" />
          <CommandList
            className={cn(shake && "!animate-shake")}
            onAnimationEnd={() => setShake(false)}
          >
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options?.map((option) => {
                const checked = !!inner?.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    onSelect={() => handleSelect(option.value)}
                  >
                    {option.label}
                    <Check
                      className={cn(
                        "ml-auto",
                        checked ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export { Combobox, ComboboxProps, ComboboxSingleProps, ComboboxMultipleProps };
