import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface HeroSectionProps {
  badge?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  description?: string
  primaryCta?: { label: string; href?: string }
  secondaryCta?: { label: string; href?: string }
  variant?: "light" | "dark"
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
  const isDark = variant === "dark"
  const titleId = React.useId()

  return (
    <section
      className={cn(
        "w-full px-6 py-24 md:py-32",
        isDark ? "bg-[#090E17]" : "bg-white",
        className
      )}
      aria-labelledby={titleId}
    >
      <div
        className={cn(
          "mx-auto max-w-4xl flex flex-col gap-6",
          align === "center" && "items-center text-center",
          align === "left" && "items-start text-left"
        )}
      >
        {badge && (
          <Badge
            variant="outline"
            className={cn(
              "text-xs tracking-widest uppercase px-3 py-1 font-medium font-mono",
              isDark
                ? "border-white/10 text-[#92DCE2] bg-white/5"
                : "border-[#090E17]/10 text-[#0B6377] bg-[#0B6377]/5"
            )}
          >
            {badge}
          </Badge>
        )}

        <h1
          id={titleId}
          className={cn(
            "text-4xl md:text-6xl lg:text-7xl font-normal leading-tight tracking-tight",
            isDark ? "text-white" : "text-[#090E17]"
          )}
          style={{ fontFamily: "var(--heading)" }}
        >
          {title}
          {titleHighlight && (
            <>
              {" "}
              <em
                className="not-italic italic"
                style={{ color: isDark ? "#35BDC8" : "#0B6377" }}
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
              color: isDark ? "#92DCE2" : "rgba(9,14,23,0.75)",
            }}
          >
            {subtitle}
          </p>
        )}

        {description && (
          <p
            className={cn(
              "text-base md:text-lg max-w-2xl leading-relaxed",
              isDark ? "text-[#92DCE2]" : "text-[#090E17]/60"
            )}
          >
            {description}
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div
            className={cn(
              "flex flex-wrap gap-3 mt-2",
              align === "center" && "justify-center"
            )}
          >
            {primaryCta && (
              <Button
                size="lg"
                nativeButton={!primaryCta.href}
                className={cn(
                  "px-7 h-11 text-sm font-semibold rounded-lg",
                  isDark
                    ? "bg-[#35BDC8] text-[#090E17] hover:bg-[#2CA0AB]"
                    : "bg-[#0B6377] text-white hover:bg-[#1A6872]"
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
                  "px-7 h-11 text-sm font-semibold rounded-lg bg-transparent",
                  isDark
                    ? "border-white/10 text-[#92DCE2] hover:bg-white/5"
                    : "border-[#090E17]/10 text-[#0B6377] hover:bg-[#0B6377]/5"
                )}
                render={secondaryCta.href ? <a href={secondaryCta.href} /> : undefined}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export { HeroSection }
export type { HeroSectionProps }
