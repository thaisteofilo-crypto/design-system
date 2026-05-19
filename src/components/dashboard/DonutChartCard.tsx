import { cn } from "@/lib/utils"

interface DonutSegment {
  label: string
  value: number
  color: string
}

interface DonutChartCardProps {
  title: string
  subtitle?: string
  segments: DonutSegment[]
  total?: string
  centerLabel?: string
  variant?: "light" | "dark"
  className?: string
}

function DonutChartCard({
  title,
  subtitle,
  segments,
  total,
  centerLabel,
  variant = "light",
  className,
}: DonutChartCardProps) {
  const isDark = variant === "dark"
  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1

  // SVG donut math
  const size = 140
  const stroke = 18
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const cx = size / 2
  const cy = size / 2

  let cumulative = 0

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

      <div className="flex flex-wrap items-center gap-5">
        <div className="relative shrink-0" style={{ width: size, height: size }}>
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
          >
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={isDark ? "#1A6872" : "#0B6377"}
              strokeOpacity={isDark ? 0.4 : 0.1}
              strokeWidth={stroke}
            />
            {segments.map((segment, i) => {
              const pct = segment.value / sum
              const dash = pct * circumference
              const gap = circumference - dash
              const offset = -cumulative * circumference
              cumulative += pct
              return (
                <circle
                  key={`${segment.label}-${i}`}
                  cx={cx}
                  cy={cy}
                  r={radius}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth={stroke}
                  strokeDasharray={`${dash} ${gap}`}
                  strokeDashoffset={offset}
                  strokeLinecap="butt"
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              )
            })}
          </svg>
          {total || centerLabel ? (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              {total ? (
                <span
                  className="text-xl leading-none"
                  style={{
                    fontFamily: "var(--heading)",
                    color: isDark ? "#F2F2F2" : "#090E17",
                  }}
                >
                  {total}
                </span>
              ) : null}
              {centerLabel ? (
                <span
                  className={cn(
                    "mt-1 font-mono text-[10px] tracking-wide uppercase",
                    isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                  )}
                >
                  {centerLabel}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        <ul className="flex flex-1 flex-col gap-2.5">
          {segments.map((segment, i) => {
            const pct = (segment.value / sum) * 100
            return (
              <li
                key={`legend-${segment.label}-${i}`}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: segment.color }}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "truncate",
                      isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                    )}
                  >
                    {segment.label}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-xs tabular-nums",
                    isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                  )}
                >
                  {segment.value.toLocaleString("pt-BR")}{" "}
                  <span
                    className={cn(
                      "ml-1",
                      isDark ? "text-[#92DCE2]/70" : "text-[#114F56]"
                    )}
                  >
                    ({pct.toFixed(1)}%)
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export { DonutChartCard }
export type { DonutChartCardProps, DonutSegment }
