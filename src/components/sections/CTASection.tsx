import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface CTASectionProps {
  badge?: string
  title: string
  titleHighlight?: string
  description?: string
  primaryCta: { label: string; href?: string }
  secondaryCta?: { label: string; href?: string }
  variant?: "light" | "dark"
  className?: string
}

function CTASection({
  badge,
  title,
  titleHighlight,
  description,
  primaryCta,
  secondaryCta,
  variant = "light",
  className,
}: CTASectionProps) {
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
      {/* Inner container with accent border on light, subtle border on dark */}
      <div
        className={cn(
          "mx-auto max-w-4xl rounded-2xl px-8 py-16 md:py-20 flex flex-col items-center text-center gap-6",
          isDark
            ? "border border-white/10 bg-white/5"
            : "border border-[#090E17]/10 bg-[#0B6377]/[0.03]"
        )}
      >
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
            "text-3xl md:text-5xl lg:text-6xl font-normal tracking-tight leading-tight max-w-2xl",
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
        </h2>

        {description && (
          <p
            className={cn(
              "text-base md:text-lg leading-relaxed max-w-xl",
              isDark ? "text-[#92DCE2]" : "text-[#090E17]/60"
            )}
          >
            {description}
          </p>
        )}

        <div className="flex flex-wrap gap-3 justify-center mt-2">
          <Button
            size="lg"
            className={cn(
              "px-7 h-11 text-sm font-semibold rounded-lg",
              isDark
                ? "bg-[#35BDC8] text-[#090E17] hover:bg-[#2CA0AB]"
                : "bg-[#0B6377] text-white hover:bg-[#1A6872]"
            )}
            nativeButton={!primaryCta.href}
            render={primaryCta.href ? <a href={primaryCta.href} /> : undefined}
          >
            {primaryCta.label}
          </Button>

          {secondaryCta && (
            <Button
              size="lg"
              variant="outline"
              className={cn(
                "px-7 h-11 text-sm font-semibold rounded-lg bg-transparent",
                isDark
                  ? "border-white/10 text-[#92DCE2] hover:bg-white/5"
                  : "border-[#090E17]/10 text-[#0B6377] hover:bg-[#0B6377]/5"
              )}
              nativeButton={!secondaryCta.href}
              render={secondaryCta.href ? <a href={secondaryCta.href} /> : undefined}
            >
              {secondaryCta.label}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

export { CTASection }
export type { CTASectionProps }
