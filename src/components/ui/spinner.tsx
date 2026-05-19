import * as React from "react"
import { cva } from "class-variance-authority"
import type { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const spinnerVariants = cva(
  "inline-block animate-spin motion-reduce:animate-none",
  {
    variants: {
      size: {
        xs: "size-3",
        sm: "size-4",
        default: "size-5",
        lg: "size-6",
        xl: "size-8",
      },
      variant: {
        default: "text-[#0B6377] dark:text-[#35BDC8]",
        accent: "text-[#35BDC8] dark:text-[#92DCE2]",
        muted: "text-[#114F56] dark:text-[#92DCE2]",
        inverse: "text-white dark:text-[#090E17]",
      },
    },
    defaultVariants: {
      size: "default",
      variant: "default",
    },
  }
)

interface SpinnerProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "role">,
    VariantProps<typeof spinnerVariants> {
  /** Optional visible label rendered next to the spinner. */
  label?: string
  /** Accessible label when no visible label is given. Defaults to "Carregando". */
  "aria-label"?: string
}

const Spinner = React.forwardRef<HTMLSpanElement, SpinnerProps>(
  (
    {
      className,
      size,
      variant,
      label,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const accessibleLabel = label ?? ariaLabel ?? "Carregando"
    return (
      <span
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={label ? undefined : accessibleLabel}
        data-slot="spinner"
        className={cn("inline-flex items-center gap-2", className)}
        {...props}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn(spinnerVariants({ size, variant }))}
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
            strokeOpacity="0.2"
          />
          <path
            d="M22 12a10 10 0 0 1-10 10"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        {label && (
          <span
            data-slot="spinner-label"
            className={cn(
              "text-sm",
              variant === "muted"
                ? "text-[#114F56] dark:text-[#92DCE2]"
                : variant === "inverse"
                  ? "text-white dark:text-[#090E17]"
                  : "text-[#090E17] dark:text-[#DEF7F9]"
            )}
          >
            {label}
          </span>
        )}
      </span>
    )
  }
)
Spinner.displayName = "Spinner"

export { Spinner, spinnerVariants }
export type { SpinnerProps }
