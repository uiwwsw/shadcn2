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
 * @description
 * `Combobox` 컴포넌트는 검색 가능한 팝오버 리스트를 통해 단일 혹은 다중 값을 선택할 수 있는 UI를 제공합니다.
 * 옵션 목록 필터링, 선택 토글, 선택 제한 등을 포함하며 제어형과 비제어형 사용 모두 지원합니다.
 *
 * @param {ComboboxProps} props - 옵션 목록, 선택 모드, 선택 제한 등을 정의하는 속성입니다.
 * @returns {JSX.Element} 검색 입력과 옵션 리스트가 포함된 콤보박스 UI를 반환합니다.
 *
 * @example
 * function Example() {
 *   return (
 *     <Combobox
 *       options={[
 *         { label: "Apple", value: "apple" },
 *         { label: "Banana", value: "banana" },
 *       ]}
 *       onSelect={(value) => console.log(value)}
 *     />
 *   );
 * }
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
