import { cn } from "@/lib/utils"
import { type LucideIcon } from "lucide-react"

const METRIC_COLORS_LIGHT = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#707C36", // Mata
  "#9B6C22", // Mel
  "#C72211", // Urucum
  "#BF505C", // Jambo
]

const METRIC_COLORS_DARK = [
  "#35BDC8", // Jala
  "#DD560D", // Brasa
  "#92DCE2", // Maré
  "#9B6C22", // Mel
  "#BF505C", // Jambo
  "#C72211", // Urucum
]

interface Metric {
  value: string
  label: string
  trend?: string
  icon?: LucideIcon
}

interface MetricsBarSectionProps {
  eyebrow?: string
  metrics: Metric[]
  layout?: "inline" | "split"
  variant?: "light" | "dark" | "teal"
  className?: string
}

function MetricsBarSection({
  eyebrow,
  metrics,
  layout = "inline",
  variant = "light",
  className,
}: MetricsBarSectionProps) {
  const isDark = variant === "dark"
  const isTeal = variant === "teal"

  const sectionBg = isDark
    ? "bg-black"
    : isTeal
    ? "bg-[#0B6377]"
    : "bg-white"

  const eyebrowColor = isDark
    ? "text-[#92DCE2]"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#1A6872]"

  const borderColor = isDark
    ? "border-[#1A6872]"
    : isTeal
    ? "border-white/20"
    : "border-[#0B6377]/40"

  const labelColor = isDark
    ? "text-[#92DCE2]"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#114F56]"

  const trendColor = isDark
    ? "text-[#35BDC8]"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#0B6377]"

  const palette = isDark ? METRIC_COLORS_DARK : METRIC_COLORS_LIGHT

  return (
    <section
      className={cn(
        "w-full px-6 py-12 md:py-16 border-y",
        sectionBg,
        borderColor,
        className
      )}
      aria-label={eyebrow || "Métricas"}
    >
      <div className="mx-auto max-w-6xl">
        {layout === "split" && eyebrow ? (
          <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr] gap-8 lg:gap-12 items-center">
            <div className="max-w-xs">
              <span
                className={cn(
                  "block text-[11px] font-bold uppercase tracking-widest font-mono mb-2",
                  eyebrowColor
                )}
              >
                {eyebrow}
              </span>
              <p
                className={cn(
                  "text-lg leading-snug",
                  isDark || isTeal ? "text-[#F2F2F2]" : "text-[#090E17]"
                )}
                style={{ fontFamily: "var(--heading)" }}
              >
                Resultados que falam por si.
              </p>
            </div>
            <MetricsList
              metrics={metrics}
              palette={palette}
              isDark={isDark}
              isTeal={isTeal}
              labelColor={labelColor}
              trendColor={trendColor}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-8">
            {eyebrow && (
              <span
                className={cn(
                  "block text-[11px] font-bold uppercase tracking-widest font-mono text-center",
                  eyebrowColor
                )}
              >
                {eyebrow}
              </span>
            )}
            <MetricsList
              metrics={metrics}
              palette={palette}
              isDark={isDark}
              isTeal={isTeal}
              labelColor={labelColor}
              trendColor={trendColor}
            />
          </div>
        )}
      </div>
    </section>
  )
}

function MetricsList({
  metrics,
  palette,
  isDark,
  isTeal,
  labelColor,
  trendColor,
}: {
  metrics: Metric[]
  palette: string[]
  isDark: boolean
  isTeal: boolean
  labelColor: string
  trendColor: string
}) {
  const dividerColor = isDark
    ? "divide-[#1A6872]"
    : isTeal
    ? "divide-white/20"
    : "divide-[#0B6377]/20"

  return (
    <ul
      className={cn(
        "w-full grid grid-cols-2 md:flex md:flex-row md:divide-x md:divide-y-0 divide-y",
        dividerColor
      )}
    >
      {metrics.map((m, i) => {
        const Icon = m.icon
        const color = isTeal
          ? "#DEF7F9"
          : palette[i % palette.length]

        return (
          <li
            key={i}
            className="flex-1 flex flex-col items-center md:items-start gap-1 px-6 py-5 md:py-2 text-center md:text-left"
            aria-label={`${m.value} ${m.label}`}
          >
            {Icon && (
              <Icon
                className="h-5 w-5 mb-1"
                style={{ color }}
                aria-hidden="true"
              />
            )}
            <div className="flex items-baseline gap-2">
              <span
                className="text-3xl md:text-4xl font-normal leading-none"
                style={{ fontFamily: "var(--heading)", color }}
                aria-hidden="true"
              >
                {m.value}
              </span>
              {m.trend && (
                <span
                  className={cn(
                    "text-xs font-semibold font-mono tracking-wide",
                    trendColor
                  )}
                >
                  {m.trend}
                </span>
              )}
            </div>
            <span
              className={cn(
                "text-xs md:text-sm font-medium",
                labelColor
              )}
            >
              {m.label}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export { MetricsBarSection }
export type { MetricsBarSectionProps, Metric }
