import * as React from "react"
import { ChevronLeft, ChevronRight, Pause } from "lucide-react"
import { cn } from "@/lib/utils"

export interface PreviewCard {
  title: string
  subtitle?: string
  /** Tailwind gradient classes, e.g. "from-[#0B6377] to-[#35BDC8]" */
  gradient: string
  /** Tailwind rotation utility, e.g. "-rotate-3" or "rotate-6" */
  rotation: string
  /** Tailwind absolute positioning classes, e.g. "top-0 left-0" */
  position: string
}

export interface HeroPromptSectionProps {
  badge?: string
  title: string
  /** Text that appears after the pulsing cursor on the second line */
  cursor?: string
  ctaLabel: string
  ctaHref?: string
  /** 5 background preview cards (defaults provided) */
  cards?: PreviewCard[]
  variant?: "light" | "dark"
  className?: string
}

/* ── Default background preview cards ────────────────────────────────── */
const DEFAULT_CARDS: PreviewCard[] = [
  {
    title: "Analytics",
    subtitle: "Real-time dashboard",
    gradient: "from-[#0B6377] to-[#35BDC8]",
    rotation: "-rotate-6",
    position: "top-[6%] left-[4%]",
  },
  {
    title: "Commerce",
    subtitle: "Checkout flow",
    gradient: "from-[#8B3D17] to-[#DD560D]",
    rotation: "rotate-8",
    position: "top-[10%] right-[5%]",
  },
  {
    title: "Studio",
    subtitle: "Editor workspace",
    gradient: "from-[#707C36] to-[#9B6C22]",
    rotation: "-rotate-3",
    position: "bottom-[8%] left-[8%]",
  },
  {
    title: "Inbox",
    subtitle: "Message threads",
    gradient: "from-[#BF505C] to-[#C72211]",
    rotation: "rotate-5",
    position: "bottom-[6%] right-[6%]",
  },
  {
    title: "Docs",
    subtitle: "Knowledge base",
    gradient: "from-[#0B363C] to-[#114F56]",
    rotation: "-rotate-2",
    position: "top-[42%] left-[44%]",
  },
]

/* ── Single background card ─────────────────────────────────────────── */
function PreviewMockCard({
  card,
  variant,
}: {
  card: PreviewCard
  variant: "light" | "dark"
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute w-[200px] h-[140px] sm:w-[240px] sm:h-[160px] md:w-[280px] md:h-[180px]",
        "rounded-2xl overflow-hidden shadow-2xl",
        "bg-gradient-to-br",
        card.gradient,
        card.rotation,
        card.position,
        variant === "light"
          ? "ring-1 ring-[#090E17]/10"
          : "ring-1 ring-white/10"
      )}
    >
      {/* Faux browser top bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-black/15 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
      </div>
      {/* Content */}
      <div className="flex h-full flex-col justify-between px-4 py-3">
        <div className="space-y-2">
          <div className="h-2 w-12 rounded-full bg-white/40" />
          <h3
            className="text-white text-lg sm:text-xl font-normal leading-tight"
            style={{ fontFamily: "var(--heading)" }}
          >
            {card.title}
          </h3>
          {card.subtitle && (
            <p className="text-[10px] sm:text-xs text-white/75 font-mono tracking-wide">
              {card.subtitle}
            </p>
          )}
        </div>
        <div className="space-y-1.5 pb-6">
          <div className="h-1.5 w-full rounded-full bg-white/25" />
          <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  )
}

function HeroPromptSection({
  badge,
  title,
  cursor,
  ctaLabel,
  ctaHref = "#",
  cards = DEFAULT_CARDS,
  variant = "light",
  className,
}: HeroPromptSectionProps) {
  const titleId = React.useId()
  const isDark = variant === "dark"

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "relative w-full min-h-[600px] md:min-h-[700px] overflow-hidden px-6 py-20",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
    >
      {/* ── Background preview cards ─────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {cards.map((card, i) => (
          <PreviewMockCard key={i} card={card} variant={variant} />
        ))}

        {/* Subtle radial vignette to bring focus to the center */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.75) 70%)"
              : "radial-gradient(ellipse at center, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.85) 70%)",
          }}
        />
      </div>

      {/* ── Foreground content ────────────────────────────────────── */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center justify-center gap-8 min-h-[560px]">
        {/* Badge (optional) */}
        {badge && (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-mono tracking-wide",
              isDark
                ? "bg-[#0B363C] text-[#DEF7F9] border border-[#35BDC8]/40"
                : "bg-[#DEF7F9] text-[#0B6377] border border-[#0B6377]/30"
            )}
          >
            {badge}
          </span>
        )}

        {/* Central prompt card */}
        <div
          className={cn(
            "relative w-full max-w-2xl rounded-3xl shadow-2xl",
            "px-8 py-10 sm:px-10 sm:py-12",
            isDark
              ? "bg-[#0B363C] border border-[#35BDC8]/30"
              : "bg-white border border-[#0B6377]/40"
          )}
        >
          <h1
            id={titleId}
            className="text-4xl sm:text-5xl md:text-6xl font-normal leading-[1.05] tracking-tight"
            style={{
              fontFamily: "var(--heading)",
              color: isDark ? "#F2F2F2" : "#090E17",
            }}
          >
            {title}
          </h1>

          {/* Second line with pulsing cursor */}
          <p
            className="mt-3 text-2xl sm:text-3xl md:text-4xl font-normal leading-snug"
            style={{
              fontFamily: "var(--heading)",
              color: isDark ? "#92DCE2" : "#114F56",
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block w-0.5 h-[0.9em] bg-current align-middle ml-1 animate-pulse motion-reduce:animate-none"
            />
            {cursor && <span className="ml-2">{cursor}</span>}
          </p>

          {/* CTA bottom-right */}
          <div className="mt-10 flex justify-end">
            <a
              href={ctaHref}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-6 py-3",
                "text-sm font-semibold transition-colors duration-150",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                isDark
                  ? "bg-[#35BDC8] text-black hover:bg-[#2CA0AB] focus-visible:outline-[#35BDC8]"
                  : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-[#0B6377]"
              )}
            >
              {ctaLabel}
            </a>
          </div>
        </div>

        {/* Prev / Pause / Next controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Anterior"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
              isDark
                ? "bg-[#0B363C] hover:bg-[#1A6872] text-[#92DCE2] focus-visible:outline-[#35BDC8]"
                : "bg-[#F2F2F2] hover:bg-[#DEF7F9] text-[#1A6872] focus-visible:outline-[#0B6377]"
            )}
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Pausar"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
              isDark
                ? "bg-[#0B363C] hover:bg-[#1A6872] text-[#92DCE2] focus-visible:outline-[#35BDC8]"
                : "bg-[#F2F2F2] hover:bg-[#DEF7F9] text-[#1A6872] focus-visible:outline-[#0B6377]"
            )}
          >
            <Pause className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Próximo"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-150",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
              isDark
                ? "bg-[#0B363C] hover:bg-[#1A6872] text-[#92DCE2] focus-visible:outline-[#35BDC8]"
                : "bg-[#F2F2F2] hover:bg-[#DEF7F9] text-[#1A6872] focus-visible:outline-[#0B6377]"
            )}
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

export { HeroPromptSection }
export type { HeroPromptSectionProps as HeroPromptProps }
