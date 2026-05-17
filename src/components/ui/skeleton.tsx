import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-[#DEF7F9] dark:bg-[#0B363C]", className)}
      {...props}
    />
  )
}

export { Skeleton }
