import * as React from "react"
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Final numeric value to count up to. */
  value: number
  /** Starting value. Defaults to 0. */
  from?: number
  /** Animation duration in seconds. Defaults to 2. */
  duration?: number
  /** Number of decimal places to render. Defaults to 0. */
  decimals?: number
  /** Optional string prefix (e.g. "$"). */
  prefix?: string
  /** Optional string suffix (e.g. "+", "%"). */
  suffix?: string
  /** Locale for number formatting via toLocaleString. */
  format?: "pt-BR" | "en-US"
  /** Restart whenever the element re-enters the viewport. Defaults to false. */
  replay?: boolean
  /** Custom className applied to the wrapping span. */
  className?: string
}

function formatNumber(
  value: number,
  locale: "pt-BR" | "en-US",
  decimals: number,
) {
  return value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function AnimatedCounter({
  value,
  from = 0,
  duration = 2,
  decimals = 0,
  prefix = "",
  suffix = "",
  format = "pt-BR",
  replay = false,
  className,
  ...rest
}: AnimatedCounterProps) {
  const reduceMotion = useReducedMotion()
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: !replay, margin: "-10% 0px -10% 0px" })
  const motionValue = useMotionValue(from)
  const [display, setDisplay] = React.useState(() =>
    formatNumber(reduceMotion ? value : from, format, decimals),
  )

  const finalLabel = `${prefix}${formatNumber(value, format, decimals)}${suffix}`

  React.useEffect(() => {
    if (reduceMotion) {
      setDisplay(formatNumber(value, format, decimals))
      return
    }

    if (!inView) return

    motionValue.set(from)
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(formatNumber(latest, format, decimals))
      },
    })

    return () => controls.stop()
  }, [
    inView,
    reduceMotion,
    value,
    from,
    duration,
    decimals,
    format,
    motionValue,
  ])

  return (
    <span
      ref={ref}
      className={cn("tabular-nums", className)}
      aria-label={finalLabel}
      role="text"
      {...rest}
    >
      <span aria-hidden="true">
        {prefix}
        {display}
        {suffix}
      </span>
    </span>
  )
}

export { AnimatedCounter }
export type { AnimatedCounterProps }
