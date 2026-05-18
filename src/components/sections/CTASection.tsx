import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"

interface CTASectionProps {
  badge?: string
  title: string
  titleHighlight?: string
  description?: string
  primaryCta: { label: string; href?: string }
  secondaryCta?: { label: string; href?: string }
  variant?: "light" | "dark" | "teal" | "glass"
  className?: string
}

function CTASection({ badge, title, titleHighlight, description, primaryCta, secondaryCta, variant = "light", className }: CTASectionProps) {
  const isDark = variant === "dark" || variant === "teal" || variant === "glass"
  const titleId = React.useId()

  const sectionClasses = cn(
    "w-full px-6 py-20 md:py-28",
    variant === "light" && "bg-[#F2F2F2]",
    variant === "dark" && "bg-[#090E17]",
    // Darkened teal bg for AAA contrast with #DEF7F9 text
    variant === "teal" && "bg-[#0B6377]",
    variant === "glass" && "bg-gradient-to-br from-[#090E17] via-[#0B363C] to-[#0B6377]/30",
    className
  )

  const inner = (
    <div className="flex flex-col items-center text-center gap-6 mx-auto max-w-3xl">
      {badge && (
        <Badge variant="outline" className={cn("text-xs tracking-widest uppercase px-3 font-medium",
          variant === "teal"
            ? "border-[#DEF7F9]/40 text-[#DEF7F9] bg-white/10"
            : isDark
            ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
            : "border-[#0B6377] text-[#0B6377] bg-white"
        )}>
          {badge}
        </Badge>
      )}

      <h2
        id={titleId}
        className={cn("text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight",
          isDark ? "text-[#F2F2F2]" : "text-[#0B6377]"
        )}
        style={{ fontFamily: "var(--heading)" }}
      >
        {title}
        {titleHighlight && (
          <> {" "}
            <em className="not-italic italic font-normal" style={{ fontFamily: "var(--heading)", color: isDark ? "#92DCE2" : "#0B6377" }}>
              {titleHighlight}
            </em>
          </>
        )}
      </h2>

      {description && (
        <p className={cn("text-base md:text-lg leading-relaxed max-w-xl",
          variant === "teal" ? "text-[#DEF7F9]" : isDark ? "text-[#92DCE2]" : "text-[#090E17]/70"
        )}>
          {description}
        </p>
      )}

      <div className="flex flex-wrap gap-3 justify-center mt-2">
        <Button size="lg"
          className={cn("px-7 h-11 text-sm font-semibold",
            variant === "teal"
              ? "bg-[#F2F2F2] text-[#0B6377] hover:bg-[#DEF7F9]"
              : isDark
              ? "bg-[#35BDC8] text-[#090E17] hover:bg-[#2CA0AB]"
              : "bg-[#0B6377] text-[#F2F2F2] hover:bg-[#1A6872]"
          )}
          nativeButton={!primaryCta.href}
          render={primaryCta.href ? <a href={primaryCta.href} /> : undefined}
        >
          {primaryCta.label}
        </Button>
        {secondaryCta && (
          <Button size="lg" variant="outline"
            className={cn("px-7 h-11 text-sm font-semibold bg-transparent",
              variant === "teal"
                ? "border-[#DEF7F9]/50 text-[#DEF7F9] hover:bg-white/10"
                : isDark
                ? "border-[#1A6872] text-[#DEF7F9] hover:bg-[#1A6872]/30"
                : "border-[#0B6377] text-[#0B6377] hover:bg-[#DEF7F9]"
            )}
            nativeButton={!secondaryCta.href}
            render={secondaryCta.href ? <a href={secondaryCta.href} /> : undefined}
          >
            {secondaryCta.label}
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <section className={sectionClasses} aria-labelledby={titleId}>
      {variant === "light" ? (
        <div className="mx-auto max-w-5xl border border-[#92DCE2] rounded-2xl px-8 py-16 bg-[#F2F2F2]">
          {inner}
        </div>
      ) : variant === "glass" ? (
        <div className="mx-auto max-w-5xl">
          <GlassCard variant="dark" blur="lg" className="px-8 py-16">
            <GlassCardContent className="p-0">{inner}</GlassCardContent>
          </GlassCard>
        </div>
      ) : (
        inner
      )}
    </section>
  )
}

export { CTASection }
export type { CTASectionProps }
