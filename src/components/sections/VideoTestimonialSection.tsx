import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Play, Quote } from "lucide-react"

interface VideoTestimonialAuthor {
  name: string
  role: string
  company: string
  initials: string
}

interface VideoTestimonialMetric {
  value: string
  label: string
}

interface VideoTestimonialSectionProps {
  badge?: string
  quote: string
  author: VideoTestimonialAuthor
  metrics?: VideoTestimonialMetric[]
  videoThumbnail?: string
  variant?: "light" | "dark"
  className?: string
}

// Rotating accent colors for metric values
const METRIC_COLORS_LIGHT = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
]

const METRIC_COLORS_DARK = [
  "#35BDC8", // Jala
  "#DD560D", // Brasa
  "#92DCE2", // Maré
  "#9B6C22", // Mel
]

function VideoTestimonialSection({
  badge,
  quote,
  author,
  metrics,
  videoThumbnail,
  variant = "light",
  className,
}: VideoTestimonialSectionProps) {
  const isDark = variant === "dark"
  const labelId = React.useId()
  const palette = isDark ? METRIC_COLORS_DARK : METRIC_COLORS_LIGHT

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
      aria-labelledby={labelId}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_6fr] gap-10 lg:gap-14 items-center">
          {/* Left — quote, author, badge */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {badge && (
              <Badge
                variant="outline"
                className={cn(
                  "text-[11px] tracking-widest uppercase px-3 font-bold font-mono self-start",
                  isDark
                    ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                    : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
                )}
              >
                {badge}
              </Badge>
            )}

            <Quote
              className={cn(
                "h-10 w-10 -mb-2",
                isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
              )}
              aria-hidden="true"
              strokeWidth={1.5}
            />

            <blockquote
              id={labelId}
              className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight leading-snug"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#F2F2F2" : "#090E17",
              }}
            >
              &ldquo;{quote}&rdquo;
            </blockquote>

            <div className="flex items-center gap-4">
              <span
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                  isDark
                    ? "bg-[#1A6872] text-[#DEF7F9]"
                    : "bg-[#0B6377] text-white"
                )}
                aria-hidden="true"
              >
                {author.initials}
              </span>
              <div className="flex flex-col">
                <span
                  className={cn(
                    "text-base font-semibold",
                    isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                  )}
                >
                  {author.name}
                </span>
                <span
                  className={cn(
                    "text-sm",
                    isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                  )}
                >
                  {author.role} &middot; {author.company}
                </span>
              </div>
            </div>
          </div>

          {/* Right — video placeholder */}
          <div
            className={cn(
              "relative aspect-video rounded-2xl overflow-hidden border",
              isDark
                ? "border-[#35BDC8] bg-[#0B363C]"
                : "border-[#0B6377] bg-[#F2F2F2]"
            )}
          >
            {/* Gradient background standing in for the video thumbnail */}
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                background: videoThumbnail
                  ? `url(${videoThumbnail}) center/cover no-repeat`
                  : isDark
                  ? "linear-gradient(135deg, #0B363C 0%, #114F56 45%, #1A6872 100%)"
                  : "linear-gradient(135deg, #DEF7F9 0%, #92DCE2 50%, #35BDC8 100%)",
              }}
            />

            {/* Soft overlay for legibility */}
            <div
              className={cn(
                "absolute inset-0",
                isDark ? "bg-black/30" : "bg-[#0B6377]/15"
              )}
              aria-hidden="true"
            />

            {/* Play button */}
            <button
              type="button"
              aria-label={`Assistir depoimento de ${author.name}`}
              className={cn(
                "absolute inset-0 m-auto h-20 w-20 md:h-24 md:w-24 rounded-full flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 cursor-pointer",
                isDark
                  ? "bg-[#35BDC8] text-black focus-visible:outline-[#35BDC8]"
                  : "bg-[#0B6377] text-white focus-visible:outline-[#0B6377]"
              )}
            >
              <Play
                className="h-8 w-8 md:h-10 md:w-10 translate-x-0.5"
                fill="currentColor"
                strokeWidth={0}
                aria-hidden="true"
              />
            </button>

            {/* Bottom strip with author name */}
            <div
              className={cn(
                "absolute bottom-0 left-0 right-0 px-5 py-3 flex items-center justify-between gap-3 backdrop-blur-sm",
                isDark ? "bg-black/55 text-[#DEF7F9]" : "bg-white/75 text-[#090E17]"
              )}
            >
              <span className="text-xs font-mono uppercase tracking-widest font-bold">
                {author.company}
              </span>
              <span
                className={cn(
                  "text-xs font-mono",
                  isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                )}
              >
                2:48 min
              </span>
            </div>
          </div>
        </div>

        {/* Metrics */}
        {metrics && metrics.length > 0 && (
          <dl
            className={cn(
              "mt-14 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-10 border-t",
              isDark ? "border-[#1A6872]" : "border-[#0B6377]/40"
            )}
          >
            {metrics.map((metric, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-2"
              >
                <dt className="order-2">
                  <span
                    className={cn(
                      "text-[11px] font-bold uppercase tracking-widest font-mono",
                      isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                    )}
                  >
                    {metric.label}
                  </span>
                </dt>
                <dd
                  className="order-1 text-4xl md:text-5xl font-normal leading-none"
                  style={{
                    fontFamily: "var(--heading)",
                    color: palette[i % palette.length],
                  }}
                >
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

export { VideoTestimonialSection }
export type {
  VideoTestimonialSectionProps,
  VideoTestimonialAuthor,
  VideoTestimonialMetric,
}
