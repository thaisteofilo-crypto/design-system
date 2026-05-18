import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"

interface HeroSectionProps {
  badge?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  description?: string
  primaryCta?: { label: string; href?: string }
  secondaryCta?: { label: string; href?: string }
  variant?: "light" | "dark" | "glass"
  align?: "left" | "center"
  className?: string
}

function HeroSection({
  badge,
  title,
  titleHighlight,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  variant = "light",
  align = "center",
  className,
}: HeroSectionProps) {
  const isDark = variant === "dark" || variant === "glass"
  const titleId = React.useId()

  const sectionClasses = cn(
    "w-full px-6 py-24 md:py-32",
    variant === "light" && "bg-[#F2F2F2]",
    variant === "dark" && "bg-[#090E17]",
    variant === "glass" && "bg-gradient-to-br from-[#090E17] via-[#0B363C] to-[#0B6377]/30",
    className
  )

  const contentClasses = cn(
    "mx-auto max-w-4xl flex flex-col gap-6",
    align === "center" && "items-center text-center",
    align === "left" && "items-start text-left"
  )

  const inner = (
    <div className={contentClasses}>
      {badge && (
        <Badge
          variant="outline"
          className={cn(
            "text-xs tracking-widest uppercase px-3 py-1 font-medium",
            isDark
              ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
              : "border-[#0B6377] text-[#0B6377] bg-white"
          )}
        >
          {badge}
        </Badge>
      )}

      <h1
        id={titleId}
        className={cn(
          "text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight",
          isDark ? "text-[#F2F2F2]" : "text-[#0B6377]"
        )}
        style={{ fontFamily: "var(--heading)" }}
      >
        {title}
        {titleHighlight && (
          <>
            {" "}
            <em
              className="font-normal not-italic italic"
              style={{ fontFamily: "var(--heading)", color: isDark ? "#92DCE2" : "#0B6377" }}
            >
              {titleHighlight}
            </em>
          </>
        )}
      </h1>

      {subtitle && (
        <p
          className={cn("text-xl md:text-2xl font-medium")}
          style={{
            fontFamily: "var(--heading)",
            color: isDark ? "#DEF7F9" : "#0B6377",
          }}
        >
          {subtitle}
        </p>
      )}

      {description && (
        <p
          className={cn(
            "text-base md:text-lg max-w-2xl leading-relaxed",
            isDark ? "text-[#92DCE2]" : "text-[#090E17]"
          )}
        >
          {description}
        </p>
      )}

      {(primaryCta || secondaryCta) && (
        <div className={cn("flex flex-wrap gap-3 mt-2", align === "center" && "justify-center")}>
          {primaryCta && (
            <Button
              size="lg"
              nativeButton={!primaryCta.href}
              className={cn(
                "px-7 h-11 text-sm font-semibold",
                isDark
                  ? "bg-[#35BDC8] text-[#090E17] hover:bg-[#2CA0AB]"
                  : "bg-[#0B6377] text-[#F2F2F2] hover:bg-[#1A6872]"
              )}
              render={primaryCta.href ? <a href={primaryCta.href} /> : undefined}
            >
              {primaryCta.label}
            </Button>
          )}
          {secondaryCta && (
            <Button
              size="lg"
              variant="outline"
              nativeButton={!secondaryCta.href}
              className={cn(
                "px-7 h-11 text-sm font-semibold",
                isDark
                  ? "border-[#1A6872] text-[#DEF7F9] hover:bg-[#1A6872]/30 bg-transparent"
                  : "border-[#0B6377] text-[#0B6377] hover:bg-[#DEF7F9] bg-white"
              )}
              render={secondaryCta.href ? <a href={secondaryCta.href} /> : undefined}
            >
              {secondaryCta.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )

  return (
    <section className={sectionClasses} aria-labelledby={titleId}>
      {variant === "glass" ? (
        <div className="mx-auto max-w-5xl px-4">
          <GlassCard variant="dark" blur="lg" className="p-8 md:p-16">
            <GlassCardContent className="p-0">{inner}</GlassCardContent>
          </GlassCard>
        </div>
      ) : (
        inner
      )}
    </section>
  )
}

export { HeroSection }
export type { HeroSectionProps }
