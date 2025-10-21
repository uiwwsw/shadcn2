"use client";

import * as React from "react";
import { format as formatDate, isAfter, isBefore } from "date-fns";
import type { Locale } from "date-fns";
import { Calendar as CalendarIcon, X as ClearIcon } from "lucide-react";
import type { Matcher } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib";

/**
 * Returns the same date clamped between min/max if provided.
 */
function clampDate(date: Date, minDate?: Date, maxDate?: Date) {
  let d = date;
  if (minDate && isBefore(d, minDate)) d = minDate;
  if (maxDate && isAfter(d, maxDate)) d = maxDate;
  return d;
}

/**
 * Format a date string safely. Returns empty string for nullish values.
 */
function safeFormat(
  date: Date | null | undefined,
  fmt: string,
  locale?: Locale
) {
  try {
    return date ? formatDate(date, fmt, { locale }) : "";
  } catch {
    return "";
  }
}

/**
 * @typedef DatePickerProps
 * 고급 DatePicker 컴포넌트
 *
 * - 제어/비제어 지원: `value`/`defaultValue` + `onChange`
 * - 최소/최대 날짜: `minDate`, `maxDate`
 * - 임의 비활성화: `isDateDisabled`
 * - 로케일/표시 포맷: `locale`, `formatStr`
 * - 보조 기능: Today 버튼, Clear 버튼, 선택 시 자동 닫힘
 * - 폼 연동: `name` 지정 시 hidden input에 ISO(yyyy-MM-dd)로 값 저장
 */
export type DatePickerProps = {
  /** 제어형 값. null이면 비어있음 */
  value?: Date | null;
  /** 비제어 초기값 */
  defaultValue?: Date | null;
  /** 값 변경 핸들러 */
  onChange?: (next: Date | null) => void;
  /** 버튼 placeholder 텍스트 */
  placeholder?: string;
  /** date-fns 포맷 문자열 (기본: 'PPP') */
  formatStr?: string;
  /** date-fns 로케일 */
  locale?: Locale;
  /** 최소 날짜 */
  minDate?: Date;
  /** 최대 날짜 */
  maxDate?: Date;
  /** 특정 날짜 비활성화 로직 (min/max와 AND 처리) */
  isDateDisabled?: (date: Date) => boolean;
  /** 선택 시 Popover 자동 닫기 (기본: true) */
  closeOnSelect?: boolean;
  /** Clear 버튼 노출 여부 (기본: true) */
  clearable?: boolean;
  /** Today 버튼 노출 여부 (기본: true) */
  showToday?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 (캘린더 열리지만 값 변경은 막힘) */
  readOnly?: boolean;
  /** 폼 name. 지정 시 hidden input으로 제출됨(yyyy-MM-dd) */
  name?: string;
  /** 외부 클래스 */
  className?: string;
  /** PopoverContent props 확장 */
  popoverContentClassName?: string;
  /** Button에 전달할 추가 props */
  buttonProps?: React.ComponentProps<typeof Button>;
  /** Calendar에 전달할 추가 props (mode, fromMonth 등 react-day-picker 래퍼 prop) */
  calendarProps?: React.ComponentProps<typeof Calendar>;
  /** 테스트용 data-testid */
  "data-testid"?: string;
};

/**
 * @description
 * `DatePicker` 컴포넌트는 단일 날짜를 선택하기 위한 팝오버 기반 UI로, 최소/최대 범위 제한과 오늘/초기화 버튼,
 * 제어형·비제어형 상태를 모두 지원합니다. 폼 제출 시 ISO 문자열을 hidden input으로 전달할 수 있습니다.
 *
 * @param {DatePickerProps} props - 날짜 선택 동작을 제어하기 위한 속성 컬렉션입니다.
 * @returns {JSX.Element} 날짜 선택 버튼과 캘린더 팝오버를 포함하는 컴포넌트를 반환합니다.
 *
 * @example
 * function Example() {
 *   const [date, setDate] = React.useState<Date | null>(null);
 *   return (
 *     <DatePicker value={date} onChange={setDate} placeholder="날짜 선택" />
 *   );
 * }
 */
export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      defaultValue = null,
      onChange,
      placeholder = "Pick a date",
      formatStr = "PPP",
      locale,
      minDate,
      maxDate,
      isDateDisabled,
      closeOnSelect = true,
      clearable = true,
      showToday = true,
      disabled,
      readOnly,
      name,
      className,
      popoverContentClassName,
      buttonProps,
      calendarProps,
      "data-testid": testId,
    },
    _ref
  ) => {
    // Controlled/Uncontrolled 상태 관리
    const isControlled = typeof value !== "undefined";
    const [uncontrolled, setUncontrolled] = React.useState<Date | null>(
      defaultValue
    );
    const selected = (isControlled ? value : uncontrolled) ?? undefined;

    const [open, setOpen] = React.useState(false);
    const mergedDisabled: Matcher[] = [
      ...(minDate ? [{ before: minDate }] : []),
      ...(maxDate ? [{ after: maxDate }] : []),
      ...(isDateDisabled ? [isDateDisabled] : []),
      ...(calendarProps?.disabled
        ? Array.isArray(calendarProps.disabled)
          ? calendarProps.disabled
          : [calendarProps.disabled]
        : []),
    ];
    const setSelected = React.useCallback(
      (next: Date | undefined) => {
        if (readOnly) return;
        const normalized = next ? clampDate(next, minDate, maxDate) : null;
        // min/max + 커스텀 disable 검사
        const blocked =
          normalized &&
          ((minDate && isBefore(normalized, minDate)) ||
            (maxDate && isAfter(normalized, maxDate)) ||
            (isDateDisabled?.(normalized) ?? false));

        if (blocked) return;

        if (!isControlled) setUncontrolled(normalized);
        onChange?.(normalized);

        if (closeOnSelect) setOpen(false);
      },
      [
        isControlled,
        minDate,
        maxDate,
        isDateDisabled,
        onChange,
        readOnly,
        closeOnSelect,
      ]
    );

    const handleClear = React.useCallback(() => {
      if (readOnly) return;
      if (!isControlled) setUncontrolled(null);
      onChange?.(null);
    }, [isControlled, onChange, readOnly]);

    const handleToday = React.useCallback(() => {
      if (readOnly) return;
      const today = new Date();
      setSelected(today);
    }, [setSelected, readOnly]);

    // hidden input (폼 제출)
    const hiddenValue = selected
      ? `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(
          2,
          "0"
        )}-${String(selected.getDate()).padStart(2, "0")}`
      : "";

    const label = safeFormat(selected, formatStr, locale) || placeholder;

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <div
          className={cn("relative inline-flex", className)}
          data-testid={testId}
        >
          <PopoverTrigger asChild>
            <Button
              ref={_ref}
              variant="outline"
              disabled={disabled}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-label="Choose date"
              data-empty={!selected}
              className={cn(
                "justify-start text-left font-normal data-[empty=true]:text-muted-foreground",
                buttonProps?.className
              )}
              {...buttonProps}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {label}
            </Button>
          </PopoverTrigger>

          {/* Clear 버튼 (선택된 값이 있고, clearable일 때) */}
          {clearable && selected && !disabled && !readOnly && (
            <Button
              type="button"
              variant="none"
              size="none"
              className="!absolute left-1 top-1/2 -translate-y-1/2 p-2 bg-white"
              aria-label="Clear date"
              onClick={handleClear}
            >
              <ClearIcon className="h-4 w-4" />
            </Button>
          )}

          {name ? (
            <input type="hidden" name={name} value={hiddenValue} />
          ) : null}
        </div>

        <PopoverContent
          className={cn("w-auto p-0", popoverContentClassName)}
          align="start"
          sideOffset={8}
        >
          <Calendar
            {...calendarProps}
            mode="single"
            selected={selected}
            onSelect={(d) => setSelected(d)}
            disabled={mergedDisabled}
          />

          {(showToday || clearable) && (
            <div className="flex items-center justify-between gap-2 border-t p-2">
              {showToday ? (
                <Button
                  type="button"
                  size="home/sm"
                  variant="outline"
                  onClick={handleToday}
                  disabled={disabled || readOnly}
                >
                  Today
                </Button>
              ) : (
                <span />
              )}

              {clearable ? (
                <Button
                  type="button"
                  size="home/sm"
                  variant="outline"
                  onClick={handleClear}
                  disabled={disabled || readOnly || !selected}
                >
                  Clear
                </Button>
              ) : null}
            </div>
          )}
        </PopoverContent>
      </Popover>
    );
  }
);

DatePicker.displayName = "DatePicker";
