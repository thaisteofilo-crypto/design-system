import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

// Darkened amber/orange for AAA on cream; clarified olive for AAA large on dark
const STAT_COLORS_LIGHT = ["#0B6377", "#8B3D17", "#C72211", "#707C36", "#7A5519", "#9B3C09"]
const STAT_COLORS_DARK  = ["#35BDC8", "#DD560D", "#92DCE2", "#9B6C22", "#BF505C", "#A6B850"]

interface Stat { value: string; label: string; description?: string }
interface StatsSectionProps {
  badge?: string
  title?: string
  stats: Stat[]
  variant?: "light" | "dark" | "bordered"
  className?: string
}

function StatsSection({ badge, title, stats, variant = "light", className }: StatsSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        variant === "light" && "bg-[#F2F2F2]",
        variant === "dark" && "bg-[#090E17]",
        variant === "bordered" && "bg-[#F2F2F2]",
        className
      )}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        {(badge || title) && (
          <div className="mb-14 flex flex-col items-center text-center gap-4">
            {badge && (
              <Badge variant="outline" className={cn("text-xs tracking-widest uppercase px-3 font-medium",
                isDark ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]" : "border-[#0B6377] text-[#0B6377] bg-white"
              )}>
                {badge}
              </Badge>
            )}
            {title && (
              <h2
                id={titleId}
                className={cn("text-3xl md:text-4xl font-bold tracking-tight", isDark ? "text-[#F2F2F2]" : "text-[#090E17]")}
                style={{ fontFamily: "var(--heading)" }}
              >
                {title}
              </h2>
            )}
          </div>
        )}

        {variant === "bordered" ? (
          <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-[#92DCE2]">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center text-center px-8 py-8 md:py-4 gap-1"
                aria-label={`${stat.value} ${stat.label}`}
              >
                <span
                  className="text-5xl md:text-6xl lg:text-7xl font-normal leading-none"
                  style={{ fontFamily: "var(--heading)", color: STAT_COLORS_LIGHT[i % STAT_COLORS_LIGHT.length] }}
                  aria-hidden="true"
                >
                  {stat.value}
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-widest text-[#090E17]" aria-hidden="true">{stat.label}</span>
                {stat.description && <span className="text-sm text-[#090E17]/70 mt-1 max-w-[180px]">{stat.description}</span>}
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-6">
            {stats.map((stat, i) => {
              const color = isDark ? STAT_COLORS_DARK[i % STAT_COLORS_DARK.length] : STAT_COLORS_LIGHT[i % STAT_COLORS_LIGHT.length]
              return (
                <div
                  key={i}
                  className="flex flex-col items-center text-center gap-1"
                  aria-label={`${stat.value} ${stat.label}`}
                >
                  <span
                    className="text-5xl md:text-6xl lg:text-7xl font-normal leading-none"
                    style={{ fontFamily: "var(--heading)", color }}
                    aria-hidden="true"
                  >
                    {stat.value}
                  </span>
                  <span
                    className={cn("mt-3 text-xs font-semibold uppercase tracking-widest", isDark ? "text-[#92DCE2]" : "text-[#090E17]")}
                    aria-hidden="true"
                  >
                    {stat.label}
                  </span>
                  {stat.description && (
                    <span className={cn("text-sm mt-1 max-w-[200px]", isDark ? "text-[#DEF7F9]/60" : "text-[#090E17]/70")}>
                      {stat.description}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export { StatsSection }
export type { StatsSectionProps, Stat }
