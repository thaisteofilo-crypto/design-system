import * as React from "react"
import { motion, useReducedMotion, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"

interface TextRevealProps {
  /** Text content to animate. */
  children: string
  /** Split unit: by word or by character. */
  split?: "word" | "char"
  /** Stagger delay (s) between each unit. */
  stagger?: number
  /** Initial delay (s) before the first unit animates. */
  delay?: number
  /** Animation duration per unit (s). */
  duration?: number
  /** Distance (px) the unit slides up from. */
  distance?: number
  /** Animate every time it enters the viewport. */
  replay?: boolean
  /** Rendered HTML tag for the wrapping element. */
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  className?: string
}

function TextReveal({
  children,
  split = "word",
  stagger = 0.04,
  delay = 0,
  duration = 0.6,
  distance = 16,
  replay = false,
  as = "span",
  className,
}: TextRevealProps) {
  const reduceMotion = useReducedMotion()
  const Tag = motion[as] as typeof motion.span

  if (reduceMotion) {
    const StaticTag = as as keyof React.JSX.IntrinsicElements
    return React.createElement(StaticTag, { className }, children)
  }

  const units =
    split === "char" ? Array.from(children) : children.split(/(\s+)/)

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: stagger,
      },
    },
  }

  const item: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: [0.16, 1, 0.3, 1] },
    },
  }

  return (
    <Tag
      className={cn("inline-block", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: !replay, margin: "-10% 0px -10% 0px" }}
      aria-label={children}
    >
      {units.map((unit, i) => {
        const isWhitespace = /^\s+$/.test(unit)
        if (isWhitespace) {
          return (
            <span key={`s-${i}`} aria-hidden="true">
              {unit}
            </span>
          )
        }
        return (
          <span
            key={`u-${i}`}
            aria-hidden="true"
            className="inline-block whitespace-pre overflow-hidden"
          >
            <motion.span className="inline-block will-change-transform" variants={item}>
              {unit}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}

export { TextReveal }
export type { TextRevealProps }
