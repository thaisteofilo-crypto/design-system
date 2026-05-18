import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

// Rotates through primary + all secondary brand colors for visual variety
const ICON_PALETTE = [
  { bg: "#0B6377", text: "#F2F2F2" }, // teal primary
  { bg: "#8B3D17", text: "#F2F2F2" }, // rust
  { bg: "#9B6C22", text: "#F2F2F2" }, // amber
  { bg: "#707C36", text: "#F2F2F2" }, // olive
  { bg: "#C72211", text: "#F2F2F2" }, // crimson
  { bg: "#BF505C", text: "#F2F2F2" }, // rose
  { bg: "#DD560D", text: "#F2F2F2" }, // orange
]

interface Feature {
  icon?: React.ElementType
  title: string
  description: string
}

interface FeatureSectionProps {
  badge?: string
  title: string
  subtitle?: string
  features: Feature[]
  columns?: 2 | 3 | 4
  variant?: "cards" | "minimal" | "numbered"
  className?: string
}

function FeatureSection({
  badge,
  title,
  subtitle,
  features,
  columns = 3,
  variant = "cards",
  className,
}: FeatureSectionProps) {
  const gridCols = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[columns]
  const titleId = React.useId()

  return (
    <section className={cn("w-full bg-[#F2F2F2] px-6 py-20 md:py-28", className)} aria-labelledby={titleId}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center text-center gap-4">
          {badge && (
            <Badge variant="outline" className="border-[#0B6377] text-[#0B6377] bg-white text-xs tracking-widest uppercase px-3 font-medium">
              {badge}
            </Badge>
          )}
          <h2 id={titleId} className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B6377] tracking-tight" style={{ fontFamily: "var(--heading)" }}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-base md:text-lg text-[#090E17]/75 max-w-2xl leading-relaxed">{subtitle}</p>
          )}
        </div>

        <div className={cn("grid grid-cols-1 gap-6", gridCols)}>
          {features.map((feature, index) => {
            const Icon = feature.icon
            const palette = ICON_PALETTE[index % ICON_PALETTE.length]

            if (variant === "cards") {
              return (
                <Card key={index} className="border border-[#92DCE2]/60 bg-white shadow-none hover:shadow-md transition-shadow">
                  <CardHeader className="gap-3">
                    {Icon && (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full" style={{ background: palette.bg }}>
                        <Icon className="h-5 w-5" style={{ color: palette.text }} aria-hidden="true" />
                      </div>
                    )}
                    <CardTitle className="text-base font-semibold text-[#090E17]">{feature.title}</CardTitle>
                    <CardDescription className="text-sm text-[#090E17]/75 leading-relaxed">{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            }

            if (variant === "minimal") {
              return (
                <div key={index} className="flex gap-4 items-start">
                  {Icon && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full mt-0.5" style={{ background: palette.bg }}>
                      <Icon className="h-4 w-4" style={{ color: palette.text }} aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold text-[#090E17]">{feature.title}</p>
                    <p className="text-sm text-[#090E17]/75 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            }

            if (variant === "numbered") {
              return (
                <div key={index} className="relative flex flex-col gap-3 pt-2">
                  <span
                    className="absolute -top-2 left-0 text-7xl font-bold leading-none select-none"
                    style={{ fontFamily: "var(--heading)", color: palette.bg, opacity: 0.15 }}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="relative z-10 mt-6 flex flex-col gap-2">
                    {Icon && (
                      <div className="flex h-9 w-9 items-center justify-center rounded-full mb-1" style={{ background: palette.bg }}>
                        <Icon className="h-4 w-4" style={{ color: palette.text }} aria-hidden="true" />
                      </div>
                    )}
                    <p className="text-base font-semibold text-[#090E17]">{feature.title}</p>
                    <p className="text-sm text-[#090E17]/75 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            }

            return null
          })}
        </div>
      </div>
    </section>
  )
}

export { FeatureSection }
export type { FeatureSectionProps, Feature }
