import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

interface TrustBadgeItem {
  icon: LucideIcon
  label: string
  description?: string
}

interface TrustBadgesSectionProps {
  eyebrow?: string
  badges: TrustBadgeItem[]
  variant?: "light" | "dark" | "teal"
  className?: string
}

function TrustBadgesSection({
  eyebrow,
  badges,
  variant = "light",
  className,
}: TrustBadgesSectionProps) {
  const isDark = variant === "dark"
  const isTeal = variant === "teal"
  const eyebrowId = React.useId()
  const hasDescription = badges.some((b) => b.description)

  // Background tokens per variant
  const sectionBg = isDark ? "bg-black" : isTeal ? "bg-[#0B6377]" : "bg-white"

  // Eyebrow color
  const eyebrowClass = isDark
    ? "text-[#92DCE2]"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#114F56]"

  // Card colors per variant
  const cardClass = isDark
    ? "border-[#1A6872] bg-[#0B363C] hover:border-[#35BDC8]"
    : isTeal
    ? "border-[#DEF7F9]/25 bg-[#114F56] hover:border-[#92DCE2]"
    : "border-[#0B6377]/40 bg-[#F2F2F2] hover:border-[#0B6377]"

  // Icon accent color
  const iconColor = isDark ? "#35BDC8" : isTeal ? "#92DCE2" : "#0B6377"
  const iconBg = isDark ? "bg-black/40" : isTeal ? "bg-[#0B363C]" : "bg-white"

  // Label color
  const labelColorStyle = isDark ? "#F2F2F2" : isTeal ? "#F2F2F2" : "#090E17"

  // Description color
  const descriptionClass = isDark
    ? "text-[#DEF7F9]/85"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#114F56]"

  return (
    <section
      className={cn(
        "w-full px-6 py-12 md:py-16",
        sectionBg,
        className
      )}
      aria-labelledby={eyebrow ? eyebrowId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <div className="mb-8 flex flex-col items-center text-center gap-2">
            <Badge
              variant="outline"
              className={cn(
                "text-[11px] tracking-widest uppercase px-3 font-bold font-mono",
                isDark
                  ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                  : isTeal
                  ? "border-[#DEF7F9]/40 text-[#DEF7F9] bg-[#0B363C]/40"
                  : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
              )}
            >
              Conformidade
            </Badge>
            <p
              id={eyebrowId}
              className={cn(
                "text-base md:text-lg max-w-xl leading-relaxed font-normal",
                eyebrowClass
              )}
            >
              {eyebrow}
            </p>
          </div>
        )}

        <ul
          className={cn(
            "grid grid-cols-2 gap-3 sm:gap-4",
            badges.length >= 5
              ? "md:grid-cols-3 lg:grid-cols-5"
              : badges.length === 4
              ? "md:grid-cols-4"
              : "md:grid-cols-3"
          )}
        >
          {badges.map((badge, i) => {
            const Icon = badge.icon
            return (
              <li key={`${badge.label}-${i}`}>
                <article
                  className={cn(
                    "h-full rounded-xl border px-4 py-4 flex transition-colors",
                    hasDescription
                      ? "flex-col items-start gap-3"
                      : "flex-row items-center gap-3 justify-center md:justify-start",
                    cardClass
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center h-9 w-9 rounded-lg shrink-0",
                      iconBg
                    )}
                    style={{ color: iconColor }}
                  >
                    <Icon
                      className="h-4.5 w-4.5"
                      aria-hidden="true"
                      strokeWidth={2}
                    />
                  </span>
                  <div
                    className={cn(
                      "min-w-0",
                      hasDescription ? "flex flex-col gap-1" : "flex flex-col"
                    )}
                  >
                    <span
                      className="text-sm font-bold font-mono uppercase tracking-widest leading-tight"
                      style={{ color: labelColorStyle }}
                    >
                      {badge.label}
                    </span>
                    {badge.description && (
                      <span
                        className={cn(
                          "text-xs leading-relaxed",
                          descriptionClass
                        )}
                      >
                        {badge.description}
                      </span>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export { TrustBadgesSection }
export type { TrustBadgesSectionProps, TrustBadgeItem }
