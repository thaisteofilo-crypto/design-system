import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

interface BeforeAfterColumn {
  label: string
  items: string[]
}

interface BeforeAfterCta {
  label: string
  href?: string
}

interface BeforeAfterSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  before: BeforeAfterColumn
  after: BeforeAfterColumn
  cta?: BeforeAfterCta
  variant?: "light" | "dark"
  className?: string
}

function BeforeAfterSection({
  badge,
  title,
  subtitle,
  before,
  after,
  cta,
  variant = "light",
  className,
}: BeforeAfterSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  // Color tokens for the "before" (negative) column
  const beforeIconColor = isDark ? "#BF505C" : "#C72211"
  const beforeIconBg = isDark ? "rgba(199, 34, 17, 0.18)" : "#FDE5E2"

  // Color tokens for the "after" (positive) column
  const afterIconColor = isDark ? "#35BDC8" : "#0B6377"
  const afterIconBg = isDark ? "rgba(53, 189, 200, 0.18)" : "#DEF7F9"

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
          <div className="mb-12 flex flex-col items-center text-center gap-4">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Before */}
          <article
            className={cn(
              "rounded-2xl border p-8 md:p-10 flex flex-col gap-6",
              isDark
                ? "border-[#1A6872] bg-[#0B363C]/30"
                : "border-[#0B6377]/40 bg-[#F2F2F2]"
            )}
          >
            <header className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  "text-[11px] font-bold uppercase tracking-widest font-mono",
                  isDark ? "text-[#BF505C]" : "text-[#C72211]"
                )}
              >
                Antes
              </span>
              <span
                className={cn(
                  "h-px flex-1",
                  isDark ? "bg-[#1A6872]" : "bg-[#0B6377]/20"
                )}
                aria-hidden="true"
              />
            </header>
            <h3
              className="text-xl md:text-2xl font-normal tracking-tight leading-snug"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#DEF7F9" : "#090E17",
              }}
            >
              {before.label}
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              {before.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full mt-0.5"
                    style={{
                      background: beforeIconBg,
                      color: beforeIconColor,
                    }}
                    aria-hidden="true"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span
                    className={cn(
                      "text-sm md:text-base leading-relaxed",
                      isDark ? "text-[#DEF7F9]/85" : "text-[#090E17]"
                    )}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          {/* After */}
          <article
            className={cn(
              "rounded-2xl border p-8 md:p-10 flex flex-col gap-6",
              isDark
                ? "border-[#35BDC8] bg-[#0B363C]"
                : "border-[#0B6377] bg-white"
            )}
          >
            <header className="flex items-center justify-between gap-3">
              <span
                className={cn(
                  "text-[11px] font-bold uppercase tracking-widest font-mono",
                  isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
                )}
              >
                Depois
              </span>
              <span
                className={cn(
                  "h-px flex-1",
                  isDark ? "bg-[#35BDC8]/40" : "bg-[#0B6377]/30"
                )}
                aria-hidden="true"
              />
            </header>
            <h3
              className="text-xl md:text-2xl font-normal tracking-tight leading-snug"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#F2F2F2" : "#090E17",
              }}
            >
              {after.label}
            </h3>
            <ul className="flex flex-col gap-4" role="list">
              {after.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="shrink-0 inline-flex items-center justify-center h-6 w-6 rounded-full mt-0.5"
                    style={{
                      background: afterIconBg,
                      color: afterIconColor,
                    }}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span
                    className={cn(
                      "text-sm md:text-base leading-relaxed",
                      isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                    )}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {cta && (
          <div className="mt-12 flex justify-center">
            <Button
              nativeButton={!cta.href}
              render={cta.href ? <a href={cta.href} /> : undefined}
              className={cn(
                "h-11 px-6 text-sm font-semibold rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2",
                isDark
                  ? "bg-[#35BDC8] text-black hover:bg-[#2CA0AB] focus-visible:outline-[#35BDC8]"
                  : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-[#0B6377]"
              )}
            >
              {cta.label}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

export { BeforeAfterSection }
export type {
  BeforeAfterSectionProps,
  BeforeAfterColumn,
  BeforeAfterCta,
}
