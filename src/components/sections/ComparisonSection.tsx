import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"

interface ComparisonRow {
  feature: string
  us: boolean | string
  them: boolean | string
}

interface ComparisonSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  usLabel?: string
  themLabel?: string
  rows: ComparisonRow[]
  footnote?: string
  variant?: "light" | "dark"
  className?: string
}

function ValueCell({
  value,
  positive,
  isDark,
}: {
  value: boolean | string
  positive: boolean
  isDark: boolean
}) {
  if (value === true) {
    return (
      <div className="flex items-center justify-center">
        <span
          className={cn(
            "inline-flex items-center justify-center h-8 w-8 rounded-full",
            positive
              ? isDark
                ? "bg-[#35BDC8] text-black"
                : "bg-[#0B6377] text-white"
              : isDark
              ? "bg-[#0B363C] text-[#92DCE2]"
              : "bg-[#DEF7F9] text-[#1A6872]"
          )}
          role="img"
          aria-label="Sim"
        >
          <Check className="h-4 w-4" aria-hidden="true" strokeWidth={3} />
        </span>
      </div>
    )
  }
  if (value === false) {
    return (
      <div className="flex items-center justify-center">
        <span
          className={cn(
            "inline-flex items-center justify-center h-8 w-8 rounded-full",
            isDark
              ? "bg-[#0B363C]/50 text-[#92DCE2]/60"
              : "bg-[#F2F2F2] text-[#5E5E5E]"
          )}
          role="img"
          aria-label="Não"
        >
          <X className="h-4 w-4" aria-hidden="true" strokeWidth={3} />
        </span>
      </div>
    )
  }
  return (
    <span
      className={cn(
        "block text-center text-sm",
        isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
      )}
    >
      {value}
    </span>
  )
}

function ComparisonSection({
  badge,
  title,
  subtitle,
  usLabel = "Nossa solução",
  themLabel = "Concorrentes",
  rows,
  footnote,
  variant = "light",
  className,
}: ComparisonSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="mx-auto max-w-5xl">
        {(badge || title || subtitle) && (
          <div className="mb-12 flex flex-col items-center text-center gap-4">
            {badge && (
              <Badge
                variant="outline"
                className={cn(
                  "text-xs tracking-widest uppercase px-3 font-medium font-mono",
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

        <div
          className={cn(
            "overflow-hidden rounded-2xl border",
            isDark
              ? "border-[#35BDC8] bg-[#0B363C]/40"
              : "border-[#0B6377] bg-white"
          )}
        >
          {/* Header */}
          <div
            className={cn(
              "grid grid-cols-[1.5fr_1fr_1fr] border-b",
              isDark ? "border-[#35BDC8]" : "border-[#0B6377]"
            )}
          >
            <div
              className={cn(
                "px-6 py-5",
                isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
              )}
            >
              <span className="text-[11px] font-bold uppercase tracking-widest font-mono">
                Recursos
              </span>
            </div>
            <div
              className={cn(
                "px-6 py-5 text-center border-l",
                isDark
                  ? "bg-[#35BDC8]/15 border-[#35BDC8]/40"
                  : "bg-[#0B6377]/[0.06] border-[#0B6377]/20"
              )}
            >
              <span
                className={cn(
                  "block text-base font-semibold leading-tight",
                  isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                )}
                style={{ fontFamily: "var(--heading)" }}
              >
                {usLabel}
              </span>
              <span
                className={cn(
                  "mt-1 inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full font-mono",
                  isDark
                    ? "bg-[#35BDC8] text-black"
                    : "bg-[#0B6377] text-white"
                )}
              >
                Recomendado
              </span>
            </div>
            <div
              className={cn(
                "px-6 py-5 text-center border-l",
                isDark ? "border-[#1A6872]" : "border-[#0B6377]/20"
              )}
            >
              <span
                className={cn(
                  "block text-base font-semibold leading-tight",
                  isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                )}
                style={{ fontFamily: "var(--heading)" }}
              >
                {themLabel}
              </span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => {
            const isLast = i === rows.length - 1
            return (
              <div
                key={i}
                className={cn(
                  "grid grid-cols-[1.5fr_1fr_1fr] items-stretch",
                  !isLast && "border-b",
                  isDark ? "border-[#1A6872]" : "border-[#0B6377]/20",
                  i % 2 === 1 &&
                    (isDark ? "bg-[#0B363C]/30" : "bg-[#F2F2F2]/60")
                )}
              >
                <div className="px-6 py-4 flex items-center">
                  <span
                    className={cn(
                      "text-sm",
                      isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                    )}
                  >
                    {row.feature}
                  </span>
                </div>
                <div
                  className={cn(
                    "px-6 py-4 flex items-center justify-center border-l",
                    isDark
                      ? "bg-[#35BDC8]/[0.08] border-[#35BDC8]/30"
                      : "bg-[#0B6377]/[0.04] border-[#0B6377]/20"
                  )}
                >
                  <ValueCell value={row.us} positive isDark={isDark} />
                </div>
                <div
                  className={cn(
                    "px-6 py-4 flex items-center justify-center border-l",
                    isDark ? "border-[#1A6872]" : "border-[#0B6377]/20"
                  )}
                >
                  <ValueCell value={row.them} positive={false} isDark={isDark} />
                </div>
              </div>
            )
          })}
        </div>

        {footnote && (
          <p
            className={cn(
              "mt-6 text-center text-xs",
              isDark ? "text-[#92DCE2]/70" : "text-[#5E5E5E]"
            )}
          >
            {footnote}
          </p>
        )}
      </div>
    </section>
  )
}

export { ComparisonSection }
export type { ComparisonSectionProps, ComparisonRow }
