import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, type LucideIcon } from "lucide-react"

const CATEGORY_COLORS = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
  "#BF505C", // Jambo
  "#DD560D", // Brasa
  "#C72211", // Urucum
]

interface Integration {
  name: string
  description: string
  icon: LucideIcon
  category?: string
  href?: string
  badge?: string
}

interface IntegrationsSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  integrations: Integration[]
  cta?: { label: string; href?: string }
  columns?: 2 | 3 | 4
  variant?: "light" | "dark"
  className?: string
}

function IntegrationsSection({
  badge,
  title,
  subtitle,
  integrations,
  cta,
  columns = 3,
  variant = "light",
  className,
}: IntegrationsSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  const gridCols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns]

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

        <ul className={cn("grid grid-cols-1 gap-4", gridCols)}>
          {integrations.map((item, i) => {
            const Icon = item.icon
            const color = CATEGORY_COLORS[i % CATEGORY_COLORS.length]
            const Wrapper = item.href ? "a" : "div"
            const wrapperProps = item.href
              ? {
                  href: item.href,
                  "aria-label": `${item.name} — ${item.description}`,
                }
              : {}

            return (
              <li key={i}>
                <Wrapper
                  {...wrapperProps}
                  className={cn(
                    "group block h-full rounded-2xl border p-5 transition-all",
                    isDark
                      ? "border-[#1A6872] bg-[#0B363C]/40 hover:border-[#35BDC8] hover:bg-[#0B363C]"
                      : "border-[#0B6377]/40 bg-white hover:border-[#0B6377] hover:bg-[#F2F2F2]/50",
                    item.href &&
                      "focus-visible:outline-2 focus-visible:outline-offset-2",
                    item.href && (isDark
                      ? "focus-visible:outline-[#35BDC8]"
                      : "focus-visible:outline-[#0B6377]")
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "shrink-0 inline-flex items-center justify-center h-11 w-11 rounded-xl",
                        isDark ? "bg-black/40" : "bg-[#F2F2F2]"
                      )}
                      style={{ color }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3
                          className={cn(
                            "text-base font-semibold leading-tight",
                            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                          )}
                        >
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span
                            className={cn(
                              "inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest font-mono",
                              isDark
                                ? "bg-[#35BDC8]/20 text-[#35BDC8]"
                                : "bg-[#DEF7F9] text-[#0B6377]"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.href && (
                          <ArrowUpRight
                            className={cn(
                              "ml-auto h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                              isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {item.category && (
                        <p
                          className={cn(
                            "mt-0.5 text-[10px] font-bold uppercase tracking-widest font-mono",
                            isDark ? "text-[#92DCE2]/80" : "text-[#1A6872]"
                          )}
                        >
                          {item.category}
                        </p>
                      )}
                      <p
                        className={cn(
                          "mt-2 text-sm leading-relaxed",
                          isDark ? "text-[#DEF7F9]/90" : "text-[#114F56]"
                        )}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Wrapper>
              </li>
            )
          })}
        </ul>

        {cta && (
          <div className="mt-12 flex justify-center">
            <Button
              nativeButton={!cta.href}
              render={cta.href ? <a href={cta.href} /> : undefined}
              className={cn(
                "h-11 px-6 text-sm font-semibold rounded-lg",
                isDark
                  ? "bg-[#35BDC8] text-black hover:bg-[#2CA0AB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35BDC8]"
                  : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6377]"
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

export { IntegrationsSection }
export type { IntegrationsSectionProps, Integration }
