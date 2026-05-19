import * as React from "react"
import type { LucideIcon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const emptyStateVariants = cva(
  "flex flex-col items-center justify-center text-center transition-colors motion-reduce:transition-none",
  {
    variants: {
      variant: {
        default: "py-12 px-6",
        card: "py-12 px-6 rounded-xl border border-[#0B6377]/40 bg-[#F2F2F2] dark:border-[#1A6872] dark:bg-[#0B363C]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof emptyStateVariants> {
  icon: LucideIcon
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      className,
      icon: Icon,
      title,
      description,
      action,
      variant,
      role = "status",
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        role={role}
        data-slot="empty-state"
        className={cn(emptyStateVariants({ variant }), className)}
        {...props}
      >
        <div
          aria-hidden="true"
          data-slot="empty-state-icon"
          className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#DEF7F9] text-[#0B6377] border border-[#0B6377]/40 dark:bg-[#0B363C] dark:text-[#35BDC8] dark:border-[#1A6872]"
        >
          <Icon className="h-6 w-6" strokeWidth={1.75} />
        </div>
        <h3
          data-slot="empty-state-title"
          style={{ fontFamily: "var(--heading)" }}
          className="text-xl text-[#090E17] dark:text-[#F2F2F2]"
        >
          {title}
        </h3>
        {description ? (
          <p
            data-slot="empty-state-description"
            className="mt-1.5 max-w-sm text-sm text-[#114F56] dark:text-[#92DCE2]"
          >
            {description}
          </p>
        ) : null}
        {action ? (
          <div data-slot="empty-state-action" className="mt-5">
            {action}
          </div>
        ) : null}
      </div>
    )
  }
)
EmptyState.displayName = "EmptyState"

export { EmptyState, emptyStateVariants }
export type { EmptyStateProps }
