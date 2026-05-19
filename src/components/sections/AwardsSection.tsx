import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

// Rotating accent colors for award icons
const AWARD_COLORS_LIGHT = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
  "#C72211", // Urucum
  "#BF505C", // Jambo
  "#DD560D", // Brasa
]

const AWARD_COLORS_DARK = [
  "#35BDC8", // Jala
  "#DD560D", // Brasa
  "#92DCE2", // Maré
  "#9B6C22", // Mel
  "#BF505C", // Jambo
  "#C72211", // Urucum
]

interface Award {
  name: string
  year: string | number
  organization: string
  icon: LucideIcon
}

interface AwardsSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  awards: Award[]
  columns?: 3 | 4 | 6
  variant?: "light" | "dark"
  className?: string
}

function AwardsSection({
  badge,
  title,
  subtitle,
  awards,
  columns,
  variant = "light",
  className,
}: AwardsSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()
  const palette = isDark ? AWARD_COLORS_DARK : AWARD_COLORS_LIGHT

  // Auto pick column count if not provided
  const inferredColumns = columns ?? (awards.length >= 6 ? 6 : awards.length >= 4 ? 4 : 3)
  const gridCols = {
    3: "sm:grid-cols-2 md:grid-cols-3",
    4: "sm:grid-cols-2 md:grid-cols-4",
    6: "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  }[inferredColumns]

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        {(badge || title || subtitle) && (
          <div className="mb-14 flex flex-col items-center text-center gap-4">
            {badge && (
              <Badge
                variant="outline"
                className={cn(
                  "text-[11px] tracking-widest uppercase px-3 font-bold font-mono",
                  isDark
                    ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                    : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
                )}
              >
                {badge}
              </Badge>
            )}
            {title && (
              <h2
                id={titleId}
                className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight max-w-3xl"
                style={{
                  fontFamily: "var(--heading)",
                  color: isDark ? "#F2F2F2" : "#090E17",
                }}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  "text-base md:text-lg max-w-2xl leading-relaxed",
                  isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
        )}

        <ul className={cn("grid grid-cols-1 gap-4 md:gap-5", gridCols)}>
          {awards.map((award, i) => {
            const Icon = award.icon
            const color = palette[i % palette.length]
            return (
              <li key={`${award.name}-${i}`}>
                <article
                  className={cn(
                    "h-full rounded-2xl border p-5 md:p-6 flex flex-col items-center text-center gap-3 transition-colors",
                    isDark
                      ? "border-[#1A6872] bg-[#0B363C]/40 hover:border-[#35BDC8]"
                      : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center h-12 w-12 rounded-xl shrink-0",
                      isDark ? "bg-black/40" : "bg-[#F2F2F2]"
                    )}
                    style={{ color }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={1.75} />
                  </span>
                  <h3
                    className={cn(
                      "text-base md:text-lg font-normal tracking-tight leading-snug"
                    )}
                    style={{
                      fontFamily: "var(--heading)",
                      color: isDark ? "#F2F2F2" : "#090E17",
                    }}
                  >
                    {award.name}
                  </h3>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      isDark ? "text-[#DEF7F9]/85" : "text-[#114F56]"
                    )}
                  >
                    {award.organization}
                  </p>
                  <span
                    className={cn(
                      "mt-auto inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono border",
                      isDark
                        ? "border-[#35BDC8] text-[#35BDC8] bg-transparent"
                        : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
                    )}
                  >
                    {award.year}
                  </span>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export { AwardsSection }
export type { AwardsSectionProps, Award }
