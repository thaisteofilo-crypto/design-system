import * as React from "react"
import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface StatCardChange {
  value: number
  direction: "up" | "down"
}

interface StatCardProps {
  label: string
  value: string
  change?: StatCardChange
  comparison?: string
  sparkline?: number[]
  icon?: LucideIcon
  accent?: string
  variant?: "light" | "dark"
  className?: string
}

function Sparkline({
  data,
  color,
  height = 40,
}: {
  data: number[]
  color: string
  height?: number
}) {
  const id = React.useId().replace(/:/g, "")
  if (data.length === 0) return null
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 100
  const points = data
    .map(
      (v, i) =>
        `${(i / (data.length - 1)) * width},${
          height - ((v - min) / range) * (height - 4) - 2
        }`
    )
    .join(" ")
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="w-full"
      style={{ height }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sparkline-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <polygon
        fill={`url(#sparkline-${id})`}
        points={`0,${height} ${points} ${width},${height}`}
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

function StatCard({
  label,
  value,
  change,
  comparison,
  sparkline,
  icon: Icon,
  accent = "#0B6377",
  variant = "light",
  className,
}: StatCardProps) {
  const isDark = variant === "dark"

  const changeIsUp = change?.direction === "up"
  const changeColor = isDark
    ? changeIsUp
      ? { color: "#92DCE2", bg: "rgba(53, 189, 200, 0.15)" }
      : { color: "#DD560D", bg: "rgba(221, 86, 13, 0.15)" }
    : changeIsUp
      ? { color: "#4A5724", bg: "rgba(112, 124, 54, 0.12)" }
      : { color: "#C72211", bg: "rgba(199, 34, 17, 0.10)" }

  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-2xl border p-5 transition-colors md:p-6",
        isDark
          ? "border-[#1A6872] bg-[#0B363C]"
          : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]/60",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-1 items-start gap-3">
          {Icon ? (
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: isDark
                  ? `${accent}33`
                  : `${accent}1A`,
                color: accent,
              }}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
          ) : null}
          <div className="flex flex-col gap-1">
            <span
              className={cn(
                "font-mono text-xs tracking-wide uppercase",
                isDark ? "text-[#92DCE2]" : "text-[#114F56]"
              )}
            >
              {label}
            </span>
            <span
              className="text-3xl leading-none md:text-4xl"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#F2F2F2" : "#090E17",
              }}
            >
              {value}
            </span>
          </div>
        </div>
        {change ? (
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs"
            style={{
              color: changeColor.color,
              backgroundColor: changeColor.bg,
            }}
            aria-label={`${changeIsUp ? "Aumento" : "Queda"} de ${change.value}%`}
          >
            {changeIsUp ? (
              <ArrowUp className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
            ) : (
              <ArrowDown className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
            )}
            {change.value.toLocaleString("pt-BR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}
            %
          </span>
        ) : null}
      </div>

      {comparison ? (
        <p
          className={cn(
            "text-xs",
            isDark ? "text-[#92DCE2]" : "text-[#114F56]"
          )}
        >
          {comparison}
        </p>
      ) : null}

      {sparkline && sparkline.length > 0 ? (
        <div className="-mb-1 -mx-1">
          <Sparkline data={sparkline} color={accent} height={44} />
        </div>
      ) : null}
    </div>
  )
}

export { StatCard }
export type { StatCardProps }
