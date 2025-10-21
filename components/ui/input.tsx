import * as React from "react";

import { cn } from "@/lib";
import { cva, VariantProps } from "class-variance-authority";
import { useDefaultProp } from "@/hooks/useDefaultProp";
/** ✅ 런타임 상수 & 타입 유니온 동시 제공 */
const INPUT_VARIANTS = ["default", "none"] as const;
type InputVariant = (typeof INPUT_VARIANTS)[number];

const INPUT_SIZES = ["default", "none", "sm", "lg"] as const;
type InputSize = (typeof INPUT_SIZES)[number];

const inputVariants = cva(
  // ✅ base: 레이아웃/구조/상태 레이어만 (테마 토큰 없음)
  [
    "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 ",
    // ※ focus/invalid 등 테마 의존 클래스는 variant.default로 이동
  ].join(" "),
  {
    variants: {
      // 🎨 variant: 테마 관련 토큰(색/배경/보더/placeholder/selection/ring 등)
      variant: {
        default: [
          "h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base",
          "shadow-xs transition-[color,box-shadow] outline-none",
          "file:text-foreground",
          "placeholder:text-muted-foreground",
          "selection:bg-primary selection:text-primary-foreground",
          "border-input",
          "dark:bg-input/30",
          // focus & invalid (테마 토큰 사용)
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        ].join(" "),
        // 🚫 완전 언스타일드
        none: "",
      } satisfies Record<InputVariant, string>,
      // 📏 size: 크기/패딩/폰트
      size: {
        default: "h-9 px-3 py-1 md:text-sm",
        none: "",
        sm: "h-8 rounded-md px-2.5 py-1 text-sm",
        lg: "h-10 rounded-md px-3.5 py-2 text-base",
      } satisfies Record<InputSize, string>,
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

/* ===== 유틸: 포맷/파싱 ===== */

/** 숫자만 남기되, 소수점 1개는 허용 */
function sanitizeNumber(input: string) {
  // '-'는 선호도에 따라 허용/차단 가능. 여기선 음수 미허용.
  let out = input.replace(/[^\d.]/g, "");
  // 소수점 2개 이상 방지
  const firstDot = out.indexOf(".");
  if (firstDot !== -1) {
    out =
      out.slice(0, firstDot + 1) + out.slice(firstDot + 1).replace(/\./g, "");
  }
  return out;
}
/** 통화 포맷: 천단위 구분(소수점 유지). 기호는 표시하지 않음
 *  - preserveTrailingDot: "12." 처럼 점으로 끝나면 표시에서 점 유지
 *  - padLeadingZero: ".5" 입력 시 "0.5"로 보정해 표시
 */
function formatCurrency(
  input: string,
  opts?: { preserveTrailingDot?: boolean; padLeadingZero?: boolean }
) {
  const preserveTrailingDot = !!opts?.preserveTrailingDot;
  const padLeadingZero = !!opts?.padLeadingZero;

  if (!input) return "";
  // 숫자/소수점만 유지 (소수점 1개)
  let clean = sanitizeNumber(input);
  if (!clean) return "";

  // ".5" 같이 소수점으로 시작하면 "0.5"로 표기
  if (padLeadingZero && clean.startsWith(".")) {
    clean = `0${clean}`;
  }

  const endsWithDot = preserveTrailingDot && clean.endsWith(".");
  const [intPartRaw, decPartRaw] = clean.split(".");
  const intPart = intPartRaw || "0";
  const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  if (endsWithDot) return `${intFormatted}.`; // "12." 유지
  if (decPartRaw != null && decPartRaw !== "") {
    return `${intFormatted}.${decPartRaw}`; // "12.3"
  }
  return intFormatted; // "12"
}

/** 전화번호 한국형 포맷 — 불완전 입력도 매끄럽게
 * - 02: 02-가변-최대4
 * - 010/011/016/017/018/019: 3-4-가변(최대4)  ← 010-1234-567 OK
 * - 기타 3자리 지역번호: 3-가변-최대4
 */
function formatPhoneKR(input: string) {
  const digits = input.replace(/\D/g, "");
  if (!digits) return "";

  // 02 (서울)
  if (digits.startsWith("02")) {
    if (digits.length <= 2) return digits; // "02"
    if (digits.length <= 6) return `${digits.slice(0, 2)}-${digits.slice(2)}`; // "02-1234"
    // 나머지는 마지막 4자리 고정, 중간 가변
    return `${digits.slice(0, 2)}-${digits.slice(
      2,
      digits.length - 4
    )}-${digits.slice(-4)}`; // "02-1234-5678"
  }

  const mobilePrefixes = ["010", "011", "016", "017", "018", "019"];
  const isMobile = mobilePrefixes.some((p) => digits.startsWith(p));

  // 휴대폰: 3-4-가변(최대4) -> 010-1234-5 / 010-1234-56 / 010-1234-567 / 010-1234-5678
  if (isMobile) {
    if (digits.length <= 3) return digits; // "010"
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`; // "010-1234"
    const mid = digits.slice(0 + 3, 0 + 3 + 4); // 고정 4
    const tail = digits.slice(3 + 4); // 남은 만큼(0~4)
    return tail
      ? `${digits.slice(0, 3)}-${mid}-${tail}`
      : `${digits.slice(0, 3)}-${mid}`;
  }

  // 그 외 3자리 지역번호: 3-가변-마지막4
  if (digits.length <= 3) return digits; // "031"
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`; // "031-2345"
  return `${digits.slice(0, 3)}-${digits.slice(
    3,
    digits.length - 4
  )}-${digits.slice(-4)}`; // "031-234-5678"
}
/** 정수부에서 선행 0 제거 (소수점이 없는 경우에만 적용)
 *  "01234" -> "1234", "0005" -> "5", "0" -> "0"
 */
function stripLeadingZerosInt(clean: string) {
  return clean.replace(/^0+(?=\d)/, "");
}

/* ===== 타입 정의 ===== */

const INPUT_TYPES = ["text", "password", "number", "currency", "tel"] as const;
type InputType = (typeof INPUT_TYPES)[number];

export type InputProps = Omit<
  React.ComponentProps<"input">,
  "size" | "value" | "defaultValue"
> &
  VariantProps<typeof inputVariants> & {
    /** 확장 타입 */
    type?: InputType;
    value?: string | number;
    defaultValue?: string | number;
    /**
     * 값 변경 콜백(옵션)
     * - number/currency: number | null
     * - tel: 숫자만의 원시 문자열(하이픈 제거)
     * - text/password: 일반 문자열
     */
    onValueChange?: (v?: string | number) => void;
    /** currency일 때 소수 입력 허용 여부 (기본 true) */
    currencyAllowDecimal?: boolean;
    telMaxDigits?: number;
  };

/**
 * @description
 * `Input` 컴포넌트는 텍스트, 숫자, 통화, 전화번호 입력 등 다양한 UX 보강 기능을 포함한 입력 필드를 제공합니다.
 * 타입에 따라 자동 포맷팅과 값 변환을 처리하며, `onValueChange`로 정규화된 값을 전달합니다.
 *
 * @param {InputProps} props - 입력 필드 유형, 변형, 값 제어, 포맷 옵션 등을 포함한 속성입니다.
 * @returns {JSX.Element} 스타일과 포맷이 적용된 입력 필드를 반환합니다.
 *
 * @example
 * <Input type="currency" onValueChange={(value) => console.log(value)} />
 */
function Input({
  className,
  type = "text",
  variant,
  size,
  onChange,
  onValueChange,
  value,
  defaultValue,
  currencyAllowDecimal = true,
  telMaxDigits = 11, // ← 추가
  ...props
}: InputProps) {
  const [inner, setInner] = useDefaultProp(defaultValue, value);
  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const raw = e.target.value;

    if (type === "number") {
      const cleaned = currencyAllowDecimal
        ? sanitizeNumber(raw)
        : raw.replace(/\D/g, "");
      setInner(cleaned);
      onChange?.({
        ...e,
        target: { ...e.target, value: cleaned },
      } as React.ChangeEvent<HTMLInputElement>);
      onValueChange?.(
        cleaned === "" || cleaned === "." ? undefined : Number(cleaned)
      );
      return;
    }

    if (type === "currency") {
      let cleaned = currencyAllowDecimal
        ? sanitizeNumber(raw)
        : raw.replace(/\D/g, "");

      // ⬇️ 정수부만 있는 경우에는 선행 0 제거 (ex. "01234" -> "1234")
      if (!cleaned.includes(".")) {
        cleaned = stripLeadingZerosInt(cleaned);
      } else {
        // 소수 케이스: ".5"는 "0.5"로 보정(이미 formatCurrency에서 처리), "0.5"는 유지
        // 별도 처리 불필요
      }

      // 표시 문자열: 트레일링 점/리딩 점 보존
      const displayed = formatCurrency(cleaned, {
        preserveTrailingDot: currencyAllowDecimal && raw.endsWith("."),
        padLeadingZero: currencyAllowDecimal && raw.trim().startsWith("."),
      });

      setInner(displayed);
      onChange?.({
        ...e,
        target: { ...e.target, value: displayed },
      } as React.ChangeEvent<HTMLInputElement>);

      // 숫자 콜백: "." 단독이나 "12."는 아직 확정 숫자 아님 → undefined
      const numericCandidate =
        cleaned === "" || cleaned === "." || cleaned.endsWith(".")
          ? undefined
          : Number(cleaned.replace(/,/g, ""));
      onValueChange?.(
        numericCandidate !== undefined && !Number.isNaN(numericCandidate)
          ? numericCandidate
          : undefined
      );
      return;
    }
    // 3) tel 분기에서 자릿수 제한 적용
    if (type === "tel") {
      // 숫자만 추출 후 최대 자릿수 제한
      const digits = raw.replace(/\D/g, "").slice(0, Math.max(0, telMaxDigits));
      const formatted = formatPhoneKR(digits);

      setInner(formatted);
      onChange?.({
        ...e,
        target: { ...e.target, value: formatted },
      } as React.ChangeEvent<HTMLInputElement>);

      // onValueChange에는 하이픈 제거 숫자 문자열 전달
      onValueChange?.(digits);
      return;
    }

    // text/password — 기본
    setInner(raw);
    onChange?.(e);
    onValueChange?.(raw);
  };
  const allowDecimal =
    type === "currency"
      ? currencyAllowDecimal
      : type === "number"
      ? currencyAllowDecimal
      : false;

  const inputMode =
    type === "tel"
      ? "tel"
      : type === "currency"
      ? allowDecimal
        ? "decimal"
        : "numeric"
      : type === "number"
      ? allowDecimal
        ? "decimal"
        : "numeric"
      : undefined;

  const pattern =
    type === "tel"
      ? "[0-9+\\- ]*"
      : type === "number" && !allowDecimal
      ? "[0-9]*"
      : type === "currency" && !allowDecimal
      ? "[0-9]*"
      : props.pattern;

  const autoComplete =
    type === "tel"
      ? "tel"
      : type === "password"
      ? "current-password"
      : props.autoComplete;

  // 실제 DOM type: tel만 진짜 tel로
  const domType: React.InputHTMLAttributes<HTMLInputElement>["type"] =
    type === "tel" ? "tel" : type === "password" ? "password" : "text";

  return (
    <input
      data-slot="input"
      type={domType}
      inputMode={inputMode}
      pattern={pattern}
      autoComplete={autoComplete}
      className={cn(inputVariants({ variant, size }), className)}
      onChange={handleChange}
      value={inner}
      aria-disabled={props.disabled}
      {...props}
    />
  );
}
export {
  Input,
  INPUT_VARIANTS,
  InputVariant,
  INPUT_SIZES,
  InputSize,
  INPUT_TYPES,
  InputType,
  inputVariants,
};
