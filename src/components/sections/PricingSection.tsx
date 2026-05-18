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

// Secondary brand colors for non-featured plan left-border accents
const PLAN_ACCENTS = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
  "#BF505C", // Jambo
]

function PricingSection({
  badge,
  title,
  subtitle,
  plans,
  variant = "light",
  className,
}: PricingSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-[#090E17]" : "bg-white",
        className
      )}
      aria-labelledby={titleId}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center gap-4">
          {badge && (
            <Badge
              variant="outline"
              className={cn(
                "text-xs tracking-widest uppercase px-3 font-medium font-mono",
                isDark
                  ? "border-white/10 text-[#92DCE2] bg-white/5"
                  : "border-[#090E17]/10 text-[#0B6377] bg-[#0B6377]/5"
              )}
            >
              {badge}
            </Badge>
          )}
          <h2
            id={titleId}
            className={cn(
              "text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight",
              isDark ? "text-white" : "text-[#090E17]"
            )}
            style={{ fontFamily: "var(--heading)" }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={cn(
                "text-base md:text-lg max-w-2xl leading-relaxed",
                isDark ? "text-[#92DCE2]" : "text-[#090E17]/60"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Plans grid */}
        <div
          className={cn(
            "grid grid-cols-1 gap-6",
            plans.length === 2 && "md:grid-cols-2 max-w-3xl mx-auto",
            plans.length === 3 && "md:grid-cols-3",
            plans.length >= 4 && "md:grid-cols-2 lg:grid-cols-4"
          )}
        >
          {plans.map((plan, index) => {
            const accent = plan.accentColor ?? PLAN_ACCENTS[index % PLAN_ACCENTS.length]
            const isFeatured = plan.featured === true

            if (isFeatured) {
              // Featured card: brand teal (#0B6377) background, light text
              return (
                <div
                  key={index}
                  className="relative flex flex-col rounded-2xl overflow-hidden shadow-2xl scale-[1.02] bg-[#0B6377]"
                  aria-label={`Plano ${plan.name} — recomendado`}
                >
                  {/* Popular badge */}
                  <div className="absolute top-4 right-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B6377] bg-white px-2 py-0.5 rounded-full font-mono">
                      Popular
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-white/70">
                      {plan.name}
                    </p>
                    <div className="mt-4 flex items-end gap-1">
                      <span
                        className="text-4xl md:text-5xl font-normal leading-none text-white"
                        style={{ fontFamily: "var(--heading)" }}
                        aria-label={plan.period ? `${plan.price} ${plan.period}` : undefined}
                      >
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-sm mb-1 text-white/70" aria-hidden="true">
                          {plan.period}
                        </span>
                      )}
                    </div>
                    {plan.description && (
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        {plan.description}
                      </p>
                    )}
                  </div>

                  <div className="mx-6 border-t border-white/15" />

                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <ul className="flex flex-col gap-2.5">
                      {plan.features.map((feature, fi) => (
                        <li key={fi} className="flex items-start gap-2.5 text-sm">
                          <span className="mt-0.5 text-xs font-bold shrink-0 text-white" aria-hidden="true">
                            ✓
                          </span>
                          <span className="text-white/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 pt-0 mt-auto">
                    <Button
                      className="w-full h-10 text-sm font-semibold rounded-lg bg-white text-[#0B6377] hover:bg-white/90"
                    >
                      {plan.cta}
                    </Button>
                  </div>
                </div>
              )
            }

            // Regular card
            return (
              <div
                key={index}
                className={cn(
                  "relative flex flex-col rounded-2xl border overflow-hidden transition-shadow",
                  isDark
                    ? "bg-white/5 border-white/10 hover:bg-white/[0.07]"
                    : "bg-white border-[#090E17]/10 shadow-sm hover:shadow-md"
                )}
                style={{ borderLeftWidth: "3px", borderLeftColor: accent }}
              >
                <div className="p-6 flex flex-col gap-1">
                  <p
                    className={cn(
                      "text-xs font-bold uppercase tracking-widest",
                      isDark ? "text-white" : "text-[#090E17]"
                    )}
                  >
                    {plan.name}
                  </p>
                  <div className="mt-4 flex items-end gap-1">
                    <span
                      className={cn(
                        "text-4xl md:text-5xl font-normal leading-none",
                        isDark ? "text-white" : "text-[#090E17]"
                      )}
                      style={{ fontFamily: "var(--heading)" }}
                      aria-label={plan.period ? `${plan.price} ${plan.period}` : undefined}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={cn(
                          "text-sm mb-1",
                          isDark ? "text-[#92DCE2]" : "text-[#090E17]/60"
                        )}
                        aria-hidden="true"
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>
                  {plan.description && (
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed",
                        isDark ? "text-[#92DCE2]" : "text-[#090E17]/60"
                      )}
                    >
                      {plan.description}
                    </p>
                  )}
                </div>

                <div
                  className={cn(
                    "mx-6 border-t",
                    isDark ? "border-white/10" : "border-[#090E17]/10"
                  )}
                />

                <div className="p-6 flex flex-col gap-3 flex-1">
                  <ul className="flex flex-col gap-2.5">
                    {plan.features.map((feature, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={cn(
                            "mt-0.5 text-xs font-bold shrink-0",
                            isDark ? "text-white" : "text-[#090E17]"
                          )}
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span
                          className={cn(
                            isDark ? "text-[#92DCE2]" : "text-[#090E17]"
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 pt-0 mt-auto">
                  <Button
                    className="w-full h-10 text-sm font-semibold rounded-lg"
                    style={{
                      background: accent,
                      color: "#ffffff",
                    }}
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
