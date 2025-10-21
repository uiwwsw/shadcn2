import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn, mergeRefs } from "@/lib";
import { useRipple } from "@/hooks/useRipple";
import { Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLoading } from "@/hooks/useLoading";
import { Slot } from "@/components/ui/slot";
/** ✅ 런타임 상수 & 타입 유니온 동시 제공 */
const BUTTON_VARIANTS = ["default", "outline", "none", "home/primary"] as const;
type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

const BUTTON_SIZES = ["default", "none", "icon", "home/sm", "home/lg"] as const;
type ButtonSize = (typeof BUTTON_SIZES)[number];

const buttonVariants = cva(
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        none: "",
        "home/primary":
          "bg-home-primary text-home-primary-foreground hover:bg-home-primary/80",
      } satisfies Record<ButtonVariant, string>,
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        none: "",
        icon: "size-9",
        "home/sm": "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        "home/lg": "h-10 rounded-md px-6 has-[>svg]:px-4",
      } satisfies Record<ButtonSize, string>,
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

/**
 * `Button` 컴포넌트는 다양한 변형과 크기를 지원하며 로딩 상태에 따른 접근성 속성을 자동으로 처리합니다.
 */
function Button({
  className,
  variant,
  size,
  asChild = false,
  ref,
  isLoading: propIsLoading,
  disabled,
  children,
  onClick,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    isLoading?: boolean;
  }) {
  const Comp = asChild ? Slot(children) : "button";
  const rippleRef = useRipple<HTMLButtonElement>();
  const [loading, startLoading] = useLoading();
  const isLoading = React.useMemo(
    () => propIsLoading ?? loading,
    [loading, propIsLoading]
  );
  const handleClick = React.useCallback(
    async (e: React.MouseEvent<HTMLButtonElement>) =>
      startLoading(Promise.resolve(onClick?.(e))),
    [startLoading, onClick]
  );
  return (
    <Comp
      ref={mergeRefs(ref, rippleRef)}
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      aria-disabled={disabled || isLoading}
      aria-live={isLoading ? "polite" : undefined}
      onClick={handleClick}
      {...(isLoading && { role: "status" })}
      {...props}
    >
      <AnimatePresence>
        {isLoading && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-inherit items-center justify-center flex"
          >
            <Loader2 className="animate-spin" />
          </motion.span>
        )}
      </AnimatePresence>
      {children}
    </Comp>
  );
}

export {
  Button,
  buttonVariants,
  BUTTON_VARIANTS,
  ButtonVariant,
  BUTTON_SIZES,
  ButtonSize,
};
