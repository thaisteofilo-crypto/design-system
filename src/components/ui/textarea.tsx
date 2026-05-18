import * as React from "react"

import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-20 w-full rounded-lg border border-[#92DCE2] bg-white text-[#090E17] px-3 py-3 text-base transition-colors outline-none placeholder:text-[#090E17]/55 dark:border-[#1A6872] dark:bg-[#0B363C] dark:text-[#F2F2F2] dark:placeholder:text-[#DEF7F9]/55 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-[#C72211] aria-invalid:ring-3 aria-invalid:ring-[#C72211]/25 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
