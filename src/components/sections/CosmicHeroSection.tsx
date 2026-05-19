import * as React from "react"
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PolaroidCard {
  title: string
  username: string
  verified?: boolean
  gradient?: string
  emphasis?: boolean
}

export interface CosmicHeroSectionProps {
  title: string
  subtitle: string
  dragIndicator?: string
  cards: PolaroidCard[]
  variant?: "dark" | "light"
  className?: string
}

/**
 * Default rotating gradients used when a card does not supply one.
 * Each is a Tailwind `from-/to-` pair consumed by `bg-gradient-to-br`.
 */
const POLAROID_GRADIENTS = [
  "from-[#8B3D17] to-[#DD560D]",
  "from-[#114F56] to-[#0B363C]",
  "from-[#BF505C] to-[#C72211]",
  "from-[#707C36] to-[#9B6C22]",
  "from-[#0B6377] to-[#35BDC8]",
]

interface Star {
  cx: number
  cy: number
  r: number
  opacity: number
  pulse: boolean
}

/**
 * Deterministic PRNG so the starry arc never reshuffles on rerender
 * (avoids hydration mismatches and visual jitter).
 */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Generates ~`count` star dots distributed along a wide circular arc that
 * crosses the upper portion of the viewport (top-left → over-the-top → bottom-right).
 *
 * Output coordinates are in the SVG viewBox space (0..100 horizontally,
 * 0..100 vertically — used with `preserveAspectRatio="none"` to stretch).
 */
function generateStars(count: number, seed = 1337): Star[] {
  const rand = mulberry32(seed)
  const stars: Star[] = []

  for (let i = 0; i < count; i++) {
    // Spread points across an angular range. Slight jitter pulls some dots
    // off the perfect arc so the cluster reads as a galaxy band, not a wire.
    const t = i / (count - 1)
    const angle = -Math.PI * 0.1 + t * Math.PI * 0.8 // -0.1π → 0.7π
    const jitter = (rand() - 0.5) * 0.06

    // Arc geometry: large radius, centre well below the viewport so only
    // the upper crown of the circle shows on screen.
    const radiusBase = 78
    const radiusJitter = rand() * 14
    const radius = radiusBase + radiusJitter

    const centerX = 50
    const centerY = 130 // below viewport — only the top of the arc is visible

    const cx = centerX + Math.cos(angle + Math.PI / 2 + jitter) * radius
    const cy = centerY - Math.sin(angle + Math.PI / 2 + jitter) * radius

    const r = 0.18 + rand() * 0.55
    const opacity = 0.25 + rand() * 0.75
    const pulse = rand() < 0.18

    stars.push({ cx, cy, r, opacity, pulse })
  }

  return stars
}

function CosmicHeroSection({
  title,
  subtitle,
  dragIndicator = "Drag to explore",
  cards,
  variant = "dark",
  className,
}: CosmicHeroSectionProps) {
  const titleId = React.useId()
  const isDark = variant === "dark"

  // Memoised so the seeded arc is computed once per component instance.
  const stars = React.useMemo(() => generateStars(120), [])

  const tokens = isDark
    ? {
        section: "bg-black",
        titleColor: "#F2F2F2",
        subtitle: "text-[#92DCE2]",
        drag: "text-[#92DCE2]/60",
        starFill: "#DEF7F9",
        cardTitle: "text-[#F2F2F2]",
        cardUser: "text-[#92DCE2]",
        verified: "text-[#35BDC8]",
      }
    : {
        section: "bg-white",
        titleColor: "#090E17",
        subtitle: "text-[#114F56]",
        drag: "text-[#114F56]/70",
        starFill: "#0B6377",
        cardTitle: "text-[#090E17]",
        cardUser: "text-[#114F56]",
        verified: "text-[#0B6377]",
      }

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "relative w-full min-h-[800px] overflow-hidden",
        tokens.section,
        className
      )}
    >
      {/* ── Decorative starry arc ── */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {/* Subtle radial vignette to lift the centre of the composition */}
        <defs>
          <radialGradient id="cosmic-glow" cx="50%" cy="20%" r="65%">
            <stop
              offset="0%"
              stopColor={isDark ? "#0B363C" : "#DEF7F9"}
              stopOpacity={isDark ? "0.35" : "0.45"}
            />
            <stop
              offset="100%"
              stopColor={isDark ? "#000000" : "#FFFFFF"}
              stopOpacity="0"
            />
          </radialGradient>
        </defs>
        <rect
          x="0"
          y="0"
          width="100"
          height="100"
          fill="url(#cosmic-glow)"
        />

        {stars.map((star, idx) => (
          <circle
            key={idx}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill={tokens.starFill}
            opacity={star.opacity}
            className={cn(
              star.pulse &&
                "animate-pulse [animation-duration:3s] motion-reduce:animate-none"
            )}
          />
        ))}
      </svg>

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-12 pt-32">
        {/* Split: title (left) + subtitle (right) */}
        <div className="mb-12 grid w-full grid-cols-1 items-end gap-8 md:grid-cols-2 md:gap-16">
          <h1
            id={titleId}
            className="text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            style={{
              color: tokens.titleColor,
              fontFamily: "var(--heading)",
            }}
          >
            {title}
          </h1>
          <p
            className={cn(
              "max-w-sm self-end text-base md:text-lg md:justify-self-end",
              tokens.subtitle
            )}
          >
            {subtitle}
          </p>
        </div>

        {/* Drag indicator */}
        <div
          className={cn(
            "mb-12 flex items-center gap-3 font-mono text-xs uppercase tracking-widest",
            tokens.drag
          )}
        >
          <ArrowLeft className="h-3 w-3" aria-hidden="true" />
          <span>{dragIndicator}</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </div>

        {/* Polaroid row */}
        <div className="flex w-full flex-col items-center justify-center gap-8 md:flex-row md:items-end md:gap-8">
          {cards.map((card, i) => {
            const gradient =
              card.gradient ?? POLAROID_GRADIENTS[i % POLAROID_GRADIENTS.length]

            return (
              <figure
                key={`${card.title}-${i}`}
                className={cn(
                  "flex flex-col items-center gap-3 transition-transform",
                  card.emphasis && "md:-translate-y-4 md:scale-110"
                )}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "aspect-[3/4] w-44 rounded-md bg-gradient-to-br shadow-2xl md:w-52",
                    gradient
                  )}
                />
                <figcaption className="text-center">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      tokens.cardTitle
                    )}
                  >
                    {card.title}
                  </p>
                  <p
                    className={cn(
                      "mt-1 inline-flex items-center gap-1 text-xs",
                      tokens.cardUser
                    )}
                  >
                    <span>By @{card.username}</span>
                    {card.verified && (
                      <BadgeCheck
                        className={cn("h-3 w-3", tokens.verified)}
                        aria-label="Verified"
                      />
                    )}
                  </p>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { CosmicHeroSection }
export type { CosmicHeroSectionProps as CosmicHeroProps }
