import { cn } from "@/lib/utils"

interface MiniChartDatum {
  label: string
  value: number
}

interface MiniChartCardProps {
  title: string
  subtitle?: string
  total?: string
  data: MiniChartDatum[]
  accent?: string
  variant?: "light" | "dark"
  className?: string
}

function MiniChartCard({
  title,
  subtitle,
  total,
  data,
  accent = "#0B6377",
  variant = "light",
  className,
}: MiniChartCardProps) {
  const isDark = variant === "dark"
  const max = data.length > 0 ? Math.max(...data.map((d) => d.value), 1) : 1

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
      <div className="flex items-start justify-between gap-3">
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
        {total ? (
          <span
            className="text-2xl leading-none md:text-3xl"
            style={{
              fontFamily: "var(--heading)",
              color: isDark ? "#F2F2F2" : "#090E17",
            }}
          >
            {total}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div
          className="flex h-32 items-end gap-1.5"
          role="img"
          aria-label={`Gráfico de barras com ${data.length} entradas`}
        >
          {data.map((datum, i) => {
            const heightPct = Math.max((datum.value / max) * 100, 4)
            return (
              <div
                key={`${datum.label}-${i}`}
                className="group/bar relative flex flex-1 items-end justify-center"
              >
                <div
                  className="relative w-full rounded-md transition-opacity"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: accent,
                    opacity: 0.85,
                  }}
                />
                <span
                  className={cn(
                    "pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 rounded px-2 py-1 font-mono text-[10px] whitespace-nowrap opacity-0 transition-opacity group-hover/bar:opacity-100",
                    isDark
                      ? "bg-[#F2F2F2] text-[#090E17]"
                      : "bg-[#090E17] text-white"
                  )}
                  aria-hidden="true"
                >
                  {datum.value.toLocaleString("pt-BR")}
                </span>
              </div>
            )
          })}
        </div>
        <div className="flex gap-1.5">
          {data.map((datum, i) => (
            <span
              key={`label-${datum.label}-${i}`}
              className={cn(
                "flex-1 text-center font-mono text-[10px]",
                isDark ? "text-[#92DCE2]" : "text-[#114F56]"
              )}
            >
              {datum.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export { MiniChartCard }
export type { MiniChartCardProps, MiniChartDatum }
