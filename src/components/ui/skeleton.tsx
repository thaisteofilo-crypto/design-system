import * as React from "react"
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  "aria-label": ariaLabel,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      // Skeleton shapes are purely decorative; aria-hidden hides them from AT.
      // When the skeleton represents a specific loading region, pass aria-label
      // and remove aria-hidden via props to announce the loading state.
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      className={cn("animate-pulse rounded-md bg-[#DEF7F9] dark:bg-[#0B363C]", className)}
      {...props}
    />
  )
}

/**
 * SkeletonContainer wraps a group of Skeleton elements and announces
 * the loading state to assistive technologies.
 *
 * Usage:
 * ```tsx
 * <SkeletonContainer aria-label="Carregando perfil do usuário">
 *   <Skeleton className="h-10 w-10 rounded-full" />
 *   <Skeleton className="h-4 w-48" />
 * </SkeletonContainer>
 * ```
 */
function SkeletonContainer({
  className,
  "aria-label": ariaLabel = "Carregando...",
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton-container"
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label={ariaLabel}
      className={cn("flex flex-col", className)}
      {...props}
    />
  )
}

export { Skeleton, SkeletonContainer }
