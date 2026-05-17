import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface PricingPlan {
  name: string
  price: string
  period?: string
  description?: string
  features: string[]
  cta: string
  featured?: boolean
  accentColor?: string
}

interface PricingSectionProps {
  badge?: string
  title: string
  subtitle?: string
  plans: PricingPlan[]
  variant?: "light" | "dark"
  className?: string
}

// Secondary brand colors for plan accents
const PLAN_ACCENTS = ["#114F56", "#8B3D17", "#9B6C22", "#707C36", "#BF505C"]

// Perceived luminance — light accents get dark text for AAA contrast
function pickReadableText(hex: string): string {
  const h = hex.replace("#", "")
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 0.299 + g * 0.587 + b * 0.114) > 140 ? "#091717" : "#F7F2E6"
}

function PricingSection({ badge, title, subtitle, plans, variant = "light", className }: PricingSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  return (
    <section className={cn("w-full px-6 py-20 md:py-28", isDark ? "bg-[#091717]" : "bg-[#F7F2E6]", className)} aria-labelledby={titleId}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center text-center gap-4">
          {badge && (
            <Badge variant="outline" className={cn("text-xs tracking-widest uppercase px-3 font-medium",
              isDark ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]" : "border-[#114F56] text-[#114F56] bg-white"
            )}>
              {badge}
            </Badge>
          )}
          <h2
            id={titleId}
            className={cn("text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight", isDark ? "text-[#F7F2E6]" : "text-[#114F56]")}
            style={{ fontFamily: "var(--heading)" }}
          >
            {title}
          </h2>
          {subtitle && (
            <p className={cn("text-base md:text-lg max-w-2xl leading-relaxed", isDark ? "text-[#92DCE2]" : "text-[#091717]/70")}>
              {subtitle}
            </p>
          )}
        </div>

        <div className={cn("grid grid-cols-1 gap-6",
          plans.length === 2 && "md:grid-cols-2 max-w-3xl mx-auto",
          plans.length === 3 && "md:grid-cols-3",
          plans.length >= 4 && "md:grid-cols-2 lg:grid-cols-4"
        )}>
          {plans.map((plan, index) => {
            const accent = plan.accentColor ?? PLAN_ACCENTS[index % PLAN_ACCENTS.length]
            const isFeatured = plan.featured

            return (
              <div
                key={index}
                className={cn(
                  "relative flex flex-col rounded-2xl border border-l-4 overflow-hidden",
                  isFeatured
                    ? "shadow-2xl scale-[1.02]"
                    : isDark
                    ? "bg-[#0B363C] border-[#1A6872]"
                    : "bg-white border-[#92DCE2]/60 hover:shadow-md transition-shadow"
                )}
                style={isFeatured
                  ? { background: accent, borderColor: accent }
                  : { borderLeftColor: accent }}
              >
                <div className="p-6 flex flex-col gap-1">
                  <p
                    className={cn("text-xs font-bold uppercase tracking-widest",
                      isFeatured ? "" : isDark ? "text-[#F7F2E6]" : "text-[#091717]"
                    )}
                    style={isFeatured ? { color: pickReadableText(accent), opacity: 0.85 } : undefined}
                  >
                    {plan.name}
                  </p>

                  <div className="mt-4 flex items-end gap-1">
                    <span
                      className={cn("text-4xl md:text-5xl font-normal leading-none",
                        isFeatured ? "" : isDark ? "text-[#DEF7F9]" : "text-[#091717]"
                      )}
                      style={isFeatured
                        ? { fontFamily: "var(--heading)", color: pickReadableText(accent) }
                        : { fontFamily: "var(--heading)" }}
                      aria-label={plan.period ? `${plan.price} ${plan.period}` : undefined}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={cn("text-sm mb-1",
                          isFeatured ? "" : isDark ? "text-[#92DCE2]" : "text-[#091717]/75"
                        )}
                        style={isFeatured ? { color: pickReadableText(accent), opacity: 0.85 } : undefined}
                        aria-hidden="true"
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>

                  {plan.description && (
                    <p
                      className={cn("mt-2 text-sm leading-relaxed",
                        isFeatured ? "" : isDark ? "text-[#92DCE2]" : "text-[#091717]/75"
                      )}
                      style={isFeatured ? { color: pickReadableText(accent), opacity: 0.85 } : undefined}
                    >
                      {plan.description}
                    </p>
                  )}
                </div>

                <div className={cn("mx-6 border-t",
                  isFeatured ? "border-[#F7F2E6]/15" : isDark ? "border-[#1A6872]" : "border-[#92DCE2]/50"
                )} />

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <ul className="flex flex-col gap-2.5">
                    {plan.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={cn("mt-0.5 text-xs font-bold shrink-0",
                            isFeatured ? "" : isDark ? "text-[#F7F2E6]" : "text-[#091717]"
                          )}
                          style={isFeatured ? { color: pickReadableText(accent) } : undefined}
                          aria-hidden="true"
                        >✓</span>
                        <span
                          className={cn(
                            isFeatured ? "" : isDark ? "text-[#DEF7F9]" : "text-[#091717]"
                          )}
                          style={isFeatured ? { color: pickReadableText(accent), opacity: 0.92 } : undefined}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <Button
                    className={cn("w-full h-10 text-sm font-semibold")}
                    style={isFeatured
                      ? { background: "#F7F2E6", color: pickReadableText("#F7F2E6") }
                      : { background: accent, color: pickReadableText(accent) }
                    }
                  >
                    {plan.cta}
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { PricingSection }
export type { PricingSectionProps, PricingPlan }
