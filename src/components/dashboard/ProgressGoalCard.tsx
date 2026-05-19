import { Clock } from "lucide-react"

import { cn } from "@/lib/utils"

interface ProgressGoalSegment {
  label: string
  value: number
  color?: string
}

type ProgressGoalFormat = "number" | "brl" | "usd" | "percent"

interface ProgressGoalCardProps {
  title: string
  subtitle?: string
  current: number
  target: number
  unit?: string
  format?: ProgressGoalFormat
  daysRemaining?: number
  segments?: ProgressGoalSegment[]
  accent?: string
  variant?: "light" | "dark"
  className?: string
}

const SEGMENT_PALETTE_LIGHT = ["#0B6377", "#114F56", "#1A6872", "#2CA0AB"]
const SEGMENT_PALETTE_DARK = ["#35BDC8", "#2CA0AB", "#92DCE2", "#DEF7F9"]

function formatValue(value: number, format: ProgressGoalFormat, unit?: string) {
  switch (format) {
    case "brl":
      return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
        maximumFractionDigits: 0,
      })
    case "usd":
      return value.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      })
    case "percent":
      return `${value.toLocaleString("pt-BR", {
        maximumFractionDigits: 1,
      })}%`
    case "number":
    default: {
      const formatted = value.toLocaleString("pt-BR")
      return unit ? `${unit} ${formatted}` : formatted
    }
  }
}

function ProgressGoalCard({
  title,
  subtitle,
  current,
  target,
  unit,
  format = "number",
  daysRemaining,
  segments,
  accent = "#0B6377",
  variant = "light",
  className,
}: ProgressGoalCardProps) {
  const isDark = variant === "dark"
  const safeTarget = target > 0 ? target : 1
  const pct = Math.min((current / safeTarget) * 100, 100)
  const palette = isDark ? SEGMENT_PALETTE_DARK : SEGMENT_PALETTE_LIGHT
  const accentColor = isDark && accent === "#0B6377" ? "#35BDC8" : accent

  const trackColor = isDark ? "rgba(146, 220, 226, 0.12)" : "rgba(11, 99, 119, 0.10)"

  // Build gradient from segments or solid accent
  let fillBackground: string
  if (segments && segments.length > 0) {
    const total = segments.reduce((acc, s) => acc + s.value, 0) || 1
    let cumulative = 0
    const stops = segments
      .map((segment, i) => {
        const start = (cumulative / total) * 100
        cumulative += segment.value
        const end = (cumulative / total) * 100
        const color = segment.color ?? palette[i % palette.length]
        return `${color} ${start}%, ${color} ${end}%`
      })
      .join(", ")
    fillBackground = `linear-gradient(90deg, ${stops})`
  } else {
    fillBackground = `linear-gradient(90deg, ${accentColor}, ${
      isDark ? "#92DCE2" : "#2CA0AB"
    })`
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-5 rounded-2xl border p-5 transition-colors md:p-6",
        isDark
          ? "border-[#1A6872] bg-[#0B363C]"
          : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]/60",
        className
      )}
    >
      <div className="flex flex-col gap-1">
        <h3
          className={cn(
            "text-sm font-medium",
            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
          )}
        >
          {title}
        </h3>
        {subtitle ? (
          <p
            className={cn(
              "font-mono text-xs",
              isDark ? "text-[#92DCE2]" : "text-[#114F56]"
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-2">
          <span
            className="text-3xl leading-none md:text-4xl"
            style={{
              fontFamily: "var(--heading)",
              color: accentColor,
            }}
          >
            {formatValue(current, format, unit)}
          </span>
          <span
            className={cn(
              "font-mono text-sm",
              isDark ? "text-[#92DCE2]" : "text-[#114F56]"
            )}
          >
            / {formatValue(target, format, unit)}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div
          className="relative h-2.5 w-full overflow-hidden rounded-full"
          style={{ backgroundColor: trackColor }}
          role="progressbar"
          aria-valuenow={Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${title}: ${Math.round(pct)}% concluído`}
        >
          <div
            className="absolute inset-y-0 left-0 rounded-full transition-[width]"
            style={{
              width: `${pct}%`,
              background: fillBackground,
            }}
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className={isDark ? "text-[#DEF7F9]" : "text-[#090E17]"}>
            {pct.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
            concluído
          </span>
          {typeof daysRemaining === "number" ? (
            <span
              className={cn(
                "inline-flex items-center gap-1",
                isDark ? "text-[#92DCE2]" : "text-[#114F56]"
              )}
            >
              <Clock className="h-3 w-3" aria-hidden="true" />
              {daysRemaining} dias restantes
            </span>
          ) : null}
        </div>
      </div>

      {segments && segments.length > 0 ? (
        <div className="flex flex-wrap gap-2 pt-1">
          {segments.map((segment, i) => {
            const color = segment.color ?? palette[i % palette.length]
            return (
              <span
                key={`${segment.label}-${i}`}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs",
                  isDark
                    ? "border-[#1A6872] bg-[#1A6872]/30 text-[#DEF7F9]"
                    : "border-[#0B6377]/40 bg-[#F2F2F2] text-[#090E17]"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
                {segment.label}
                <span
                  className={cn(
                    "ml-0.5",
                    isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                  )}
                >
                  {formatValue(segment.value, format, unit)}
                </span>
              </span>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

export { ProgressGoalCard }
export type {
  ProgressGoalCardProps,
  ProgressGoalSegment,
  ProgressGoalFormat,
}
