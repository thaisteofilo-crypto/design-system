import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface PhotoCard {
  src?: string
  alt?: string
}

interface HeroAppSectionProps {
  title: string
  subtitle?: string
  ctaLabel?: string
  ctaHref?: string
  appScreenContent?: React.ReactNode
  photoCards?: PhotoCard[]
  className?: string
}

const DEFAULT_PHOTO_CARDS: PhotoCard[] = [
  { alt: "Foto 1" },
  { alt: "Foto 2" },
  { alt: "Foto 3" },
  { alt: "Foto 4" },
  { alt: "Foto 5" },
  { alt: "Foto 6" },
]

// Positions and rotations for scattered photo cards around the phone mockup.
// Left column: 3 cards stacked, Right column: 3 cards stacked.
// Values are intentionally asymmetric to feel natural.
const CARD_CONFIGS = [
  // Left side
  { style: { top: "8%",  left: "2%"  }, rotate: "-6deg",  zIndex: 2 },
  { style: { top: "36%", left: "0%"  }, rotate: "3deg",   zIndex: 2 },
  { style: { top: "62%", left: "4%"  }, rotate: "-4deg",  zIndex: 2 },
  // Right side
  { style: { top: "10%", right: "2%" }, rotate: "7deg",   zIndex: 2 },
  { style: { top: "38%", right: "0%" }, rotate: "-3deg",  zIndex: 2 },
  { style: { top: "60%", right: "4%" }, rotate: "5deg",   zIndex: 2 },
]

function PhoneShell({ children }: { children?: React.ReactNode }) {
  return (
    <div
      className="relative mx-auto flex flex-col overflow-hidden"
      style={{
        width: 280,
        height: 560,
        borderRadius: "2.5rem",
        background: "#0B1A1C",
        border: "2.5px solid #1A6872",
        boxShadow:
          "0 0 0 6px #0B363C, 0 32px 80px 0 rgba(0,0,0,0.7), 0 8px 24px 0 rgba(53,189,200,0.08)",
      }}
    >
      {/* Dynamic Island notch */}
      <div
        className="mx-auto mt-3 shrink-0"
        style={{
          width: 96,
          height: 20,
          borderRadius: 99,
          background: "#040C0D",
          boxShadow: "inset 0 1px 2px rgba(0,0,0,0.7)",
        }}
        aria-hidden="true"
      />

      {/* Screen content area */}
      <div className="relative flex flex-1 flex-col overflow-hidden" style={{ background: "#0B1A1C" }}>
        {children ? (
          children
        ) : (
          <DefaultAppScreen />
        )}
      </div>

      {/* Home indicator */}
      <div
        className="mx-auto mb-2 shrink-0"
        style={{
          width: 100,
          height: 4,
          borderRadius: 99,
          background: "#1A6872",
          opacity: 0.7,
        }}
        aria-hidden="true"
      />
    </div>
  )
}

function DefaultAppScreen() {
  return (
    <div className="flex flex-1 flex-col gap-2 px-4 pt-3">
      {/* App bar */}
      <div className="flex items-center justify-between">
        <div
          className="h-3 rounded-full"
          style={{ width: 56, background: "#1A6872" }}
          aria-hidden="true"
        />
        <div
          className="size-6 rounded-full"
          style={{ background: "#0B363C", border: "1.5px solid #1A6872" }}
          aria-hidden="true"
        />
      </div>

      {/* Event title area */}
      <div className="mt-1 flex flex-col gap-1" aria-hidden="true">
        <div className="h-5 w-3/4 rounded-md" style={{ background: "#1A6872" }} />
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="size-2 rounded-full" style={{ background: "#35BDC8" }} />
          <div className="h-2 w-16 rounded" style={{ background: "#1A6872", opacity: 0.6 }} />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="size-2 rounded-full" style={{ background: "#35BDC8" }} />
          <div className="h-2 w-20 rounded" style={{ background: "#1A6872", opacity: 0.6 }} />
        </div>
      </div>

      {/* CTA row */}
      <div className="flex gap-2 mt-1" aria-hidden="true">
        <div
          className="h-7 flex-1 rounded-lg"
          style={{ background: "#0B363C", border: "1px solid #1A6872" }}
        />
        <div
          className="h-7 flex-1 rounded-lg"
          style={{ background: "#35BDC8", opacity: 0.85 }}
        />
      </div>

      {/* Photo grid */}
      <div
        className="mt-1 grid flex-1 gap-1.5"
        style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
        aria-hidden="true"
      >
        {[
          "#1A6872",
          "#0B363C",
          "#114F56",
          "#0B363C",
          "#1A6872",
          "#114F56",
        ].map((bg, i) => (
          <div
            key={i}
            className="rounded-lg"
            style={{
              background: bg,
              minHeight: 56,
              border: "1px solid #1A6872",
              opacity: i % 2 === 0 ? 1 : 0.7,
            }}
          />
        ))}
      </div>
    </div>
  )
}

function ScatteredPhotoCard({
  card,
  config,
}: {
  card: PhotoCard
  config: (typeof CARD_CONFIGS)[number]
}) {
  return (
    <div
      aria-hidden="true"
      className="absolute w-32 overflow-hidden rounded-xl"
      style={{
        ...config.style,
        height: 176,
        transform: `rotate(${config.rotate})`,
        zIndex: config.zIndex,
        border: "1.5px solid #1A6872",
        background: "#0B1A1C",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(53,189,200,0.06)",
      }}
    >
      {card.src ? (
        <img
          src={card.src}
          alt={card.alt ?? ""}
          className="h-full w-full object-cover"
          draggable={false}
        />
      ) : (
        /* Placeholder with subtle teal gradient and grain */
        <div
          className="flex h-full w-full flex-col items-center justify-end pb-3"
          style={{
            background:
              "linear-gradient(160deg, #0B363C 0%, #090E17 60%, #0B1A1C 100%)",
          }}
        >
          {/* Simulated photo content lines */}
          <div className="w-5/6 space-y-1" aria-hidden="true">
            <div
              className="h-2 rounded-full"
              style={{ background: "#1A6872", opacity: 0.8 }}
            />
            <div
              className="h-2 w-4/6 rounded-full"
              style={{ background: "#1A6872", opacity: 0.5 }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function HeroAppSection({
  title,
  subtitle,
  ctaLabel = "Começar agora",
  ctaHref,
  appScreenContent,
  photoCards,
  className,
}: HeroAppSectionProps) {
  const titleId = React.useId()
  const cards = photoCards && photoCards.length > 0 ? photoCards : DEFAULT_PHOTO_CARDS
  // Clamp to at most 6 cards (3 left + 3 right)
  const visibleCards = cards.slice(0, 6)

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "relative w-full overflow-hidden px-6 pb-0 pt-20 md:pt-28",
        className
      )}
      style={{ background: "#090E17" }}
    >
      {/* Subtle radial glow behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 80%, rgba(53,189,200,0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Text content ── */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <h1
          id={titleId}
          className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
          style={{ fontFamily: "var(--heading)", color: "#F2F2F2" }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="max-w-xl text-lg leading-relaxed md:text-xl"
            style={{ color: "#DEF7F9" }}
          >
            {subtitle}
          </p>
        )}

        <Button
          size="lg"
          nativeButton={!ctaHref}
          className="mt-1 px-8 text-sm font-semibold"
          style={
            {
              background: "#35BDC8",
              color: "#090E17",
              borderRadius: "0.75rem",
              // hover handled by inline style override via CSS custom property isn't possible,
              // so we keep the Tailwind class for hover and override base via style
            } as React.CSSProperties
          }
          // Tailwind hover classes that override the inline style background on hover
          // are not reliable, so we add them as className additions
          // and keep hover color via CSS vars already set in index.css.
          // Using onMouseEnter/Leave for reliable hover on the inline-styled button.
          render={ctaHref ? <a href={ctaHref} /> : undefined}
        >
          {ctaLabel}
        </Button>
      </div>

      {/* ── Phone + scattered cards ── */}
      <div
        className="relative z-10 mx-auto mt-14 md:mt-20"
        style={{
          // Wide enough to contain the absolute photo cards without overflow
          maxWidth: 720,
          minHeight: 600,
        }}
      >
        {/* Scattered photo cards */}
        {visibleCards.map((card, i) => {
          const config = CARD_CONFIGS[i]
          if (!config) return null
          return (
            <ScatteredPhotoCard key={i} card={card} config={config} />
          )
        })}

        {/* Center phone mockup */}
        <div
          className="relative z-20 mx-auto"
          style={{ width: 280 }}
        >
          <PhoneShell>{appScreenContent}</PhoneShell>
        </div>
      </div>
    </section>
  )
}

export { HeroAppSection }
export type { HeroAppSectionProps, PhotoCard }
