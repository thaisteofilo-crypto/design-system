import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const kbdVariants = cva(
  "inline-flex items-center justify-center font-mono font-medium tracking-wide rounded-md border bg-[#F2F2F2] text-[#090E17] border-[#0B6377]/40 shadow-[inset_0_-1px_0_0_rgba(11,99,119,0.15)] dark:bg-[#0B363C] dark:text-[#DEF7F9] dark:border-[#1A6872] dark:shadow-[inset_0_-1px_0_0_rgba(53,189,200,0.2)] select-none whitespace-nowrap",
  {
    variants: {
      size: {
        sm: "h-4 min-w-4 px-1 text-[10px]",
        default: "h-5 min-w-5 px-1.5 text-xs",
        lg: "h-7 min-w-7 px-2 text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
)

interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof kbdVariants> {}

const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <kbd
        ref={ref}
        data-slot="kbd"
        className={cn(kbdVariants({ size }), className)}
        {...props}
      />
    )
  }
)
Kbd.displayName = "Kbd"

export { Kbd, kbdVariants }
export type { KbdProps }
