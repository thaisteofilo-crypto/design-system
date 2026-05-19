import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MarqueeTextProps {
  /** Content to scroll horizontally. */
  children: React.ReactNode
  /** Scroll speed in pixels per second. */
  speed?: number
  /** Scroll direction. */
  direction?: "left" | "right"
  /** Pause animation while hovering the marquee. */
  pauseOnHover?: boolean
  /** Optional gap between content copies (Tailwind class fragment, default gap-12). */
  gapClassName?: string
  className?: string
}

function MarqueeText({
  children,
  speed = 50,
  direction = "left",
  pauseOnHover = false,
  gapClassName = "gap-12",
  className,
}: MarqueeTextProps) {
  const reduceMotion = useReducedMotion()
  const trackRef = React.useRef<HTMLDivElement>(null)
  const [contentWidth, setContentWidth] = React.useState(0)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    const node = trackRef.current
    if (!node) return

    const measure = () => {
      // Measure the width of a single copy (first child of the track).
      const firstCopy = node.firstElementChild as HTMLElement | null
      if (firstCopy) setContentWidth(firstCopy.offsetWidth)
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(node)
    return () => ro.disconnect()
  }, [children])

  const distance = contentWidth
  const duration = distance > 0 ? distance / Math.max(speed, 1) : 0

  // Loop one full copy width — duplicated content keeps the loop seamless.
  const animateX =
    direction === "left" ? [0, -distance] : [-distance, 0]

  const shouldAnimate = !reduceMotion && distance > 0 && !paused

  return (
    <div
      className={cn("relative w-full overflow-hidden", className)}
      role="marquee"
      aria-live="off"
      onMouseEnter={pauseOnHover ? () => setPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setPaused(false) : undefined}
    >
      <motion.div
        ref={trackRef}
        className={cn("flex w-max flex-nowrap items-center", gapClassName)}
        animate={shouldAnimate ? { x: animateX } : { x: 0 }}
        transition={
          shouldAnimate
            ? {
                duration,
                repeat: Infinity,
                ease: "linear",
              }
            : { duration: 0 }
        }
        aria-hidden="true"
      >
        <div className={cn("flex flex-nowrap items-center", gapClassName)}>
          {children}
        </div>
        <div className={cn("flex flex-nowrap items-center", gapClassName)}>
          {children}
        </div>
      </motion.div>
      {/* Visually hidden copy for screen readers */}
      <span className="sr-only">{flattenText(children)}</span>
    </div>
  )
}

function flattenText(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(flattenText).join(" ")
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode }
    return flattenText(props.children)
  }
  return ""
}

export { MarqueeText }
export type { MarqueeTextProps }
