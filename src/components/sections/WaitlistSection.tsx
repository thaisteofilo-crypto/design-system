import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, Sparkles } from "lucide-react"

interface WaitlistSectionProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  placeholder?: string
  ctaLabel?: string
  successMessage?: string
  signupCount?: number
  avatars?: { initials: string; color?: string }[]
  perks?: string[]
  launchDate?: string
  variant?: "light" | "dark" | "teal"
  className?: string
}

const AVATAR_PALETTE = [
  "#0B6377",
  "#8B3D17",
  "#9B6C22",
  "#C72211",
  "#707C36",
  "#BF505C",
  "#DD560D",
]

function WaitlistSection({
  badge,
  title,
  highlight,
  subtitle,
  placeholder = "voce@empresa.com",
  ctaLabel = "Entrar na lista",
  successMessage = "Pronto! Você está na lista. Avisaremos antes do lançamento.",
  signupCount,
  avatars,
  perks = [],
  launchDate,
  variant = "light",
  className,
}: WaitlistSectionProps) {
  const isDark = variant === "dark"
  const isTeal = variant === "teal"
  const [submitted, setSubmitted] = React.useState(false)
  const titleId = React.useId()
  const inputId = React.useId()

  const sectionBg = isDark
    ? "bg-black"
    : isTeal
    ? "bg-[#0B6377]"
    : "bg-white"

  const titleColor = isDark || isTeal ? "#F2F2F2" : "#090E17"
  const highlightColor = isDark
    ? "#35BDC8"
    : isTeal
    ? "#DEF7F9"
    : "#0B6377"
  const subtitleColor = isDark
    ? "text-[#92DCE2]"
    : isTeal
    ? "text-[#DEF7F9]"
    : "text-[#114F56]"
  const mutedColor = isDark
    ? "text-[#92DCE2]"
    : isTeal
    ? "text-[#92DCE2]"
    : "text-[#1A6872]"

  const inputClasses = cn(
    "h-12 text-base",
    isTeal && "bg-white/10 border-white/30 text-white placeholder:text-white/60"
  )

  return (
    <section
      className={cn(
        "relative w-full px-6 py-24 md:py-32 overflow-hidden",
        sectionBg,
        className
      )}
      aria-labelledby={titleId}
    >
      {/* Decorative gradient blob */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full blur-3xl",
          isDark ? "bg-[#35BDC8]/10" : isTeal ? "bg-[#35BDC8]/30" : "bg-[#0B6377]/[0.04]"
        )}
      />

      <div className="relative mx-auto max-w-2xl flex flex-col items-center text-center gap-6">
        {badge && (
          <Badge
            variant="outline"
            className={cn(
              "text-xs tracking-widest uppercase px-3 font-medium font-mono inline-flex items-center gap-1.5",
              isDark
                ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                : isTeal
                ? "border-white/30 text-white bg-white/10"
                : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
            )}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {badge}
          </Badge>
        )}

        <h2
          id={titleId}
          className="text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.05]"
          style={{ fontFamily: "var(--heading)", color: titleColor }}
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span style={{ color: highlightColor }}>{highlight}</span>
            </>
          )}
        </h2>

        {subtitle && (
          <p
            className={cn(
              "text-base md:text-lg max-w-xl leading-relaxed",
              subtitleColor
            )}
          >
            {subtitle}
          </p>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
          className="w-full max-w-md mx-auto flex flex-col sm:flex-row gap-2 mt-2"
          aria-describedby={submitted ? `${inputId}-success` : undefined}
        >
          <label htmlFor={inputId} className="sr-only">
            E-mail
          </label>
          <Input
            id={inputId}
            type="email"
            required
            aria-required="true"
            placeholder={placeholder}
            disabled={submitted}
            className={inputClasses}
          />
          <Button
            type="submit"
            nativeButton
            disabled={submitted}
            className={cn(
              "h-12 px-6 text-sm font-semibold rounded-lg shrink-0",
              isDark
                ? "bg-[#35BDC8] text-black hover:bg-[#2CA0AB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35BDC8]"
                : isTeal
                ? "bg-white text-[#0B6377] hover:bg-[#DEF7F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6377]"
            )}
          >
            {submitted ? (
              <>
                <Check className="h-4 w-4 mr-1" aria-hidden="true" />
                Adicionado
              </>
            ) : (
              ctaLabel
            )}
          </Button>
        </form>

        {submitted && (
          <p
            id={`${inputId}-success`}
            role="status"
            className={cn(
              "text-sm font-medium",
              isDark
                ? "text-[#35BDC8]"
                : isTeal
                ? "text-[#DEF7F9]"
                : "text-[#0B6377]"
            )}
          >
            {successMessage}
          </p>
        )}

        {perks.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-1">
            {perks.map((perk, i) => (
              <li
                key={i}
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs",
                  mutedColor
                )}
              >
                <Check
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isDark
                      ? "text-[#35BDC8]"
                      : isTeal
                      ? "text-[#DEF7F9]"
                      : "text-[#0B6377]"
                  )}
                  aria-hidden="true"
                />
                {perk}
              </li>
            ))}
          </ul>
        )}

        {(signupCount || avatars?.length) && (
          <div className="mt-6 flex items-center gap-3">
            {avatars && avatars.length > 0 && (
              <div className="flex -space-x-2" aria-hidden="true">
                {avatars.slice(0, 5).map((av, i) => (
                  <div
                    key={i}
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white ring-2",
                      isDark
                        ? "ring-black"
                        : isTeal
                        ? "ring-[#0B6377]"
                        : "ring-white"
                    )}
                    style={{
                      backgroundColor:
                        av.color || AVATAR_PALETTE[i % AVATAR_PALETTE.length],
                    }}
                  >
                    {av.initials}
                  </div>
                ))}
              </div>
            )}
            {signupCount !== undefined && (
              <span className={cn("text-sm font-medium", mutedColor)}>
                <span
                  className={cn(
                    "font-bold",
                    isDark || isTeal ? "text-[#F2F2F2]" : "text-[#090E17]"
                  )}
                >
                  {signupCount.toLocaleString("pt-BR")}+
                </span>{" "}
                pessoas já entraram
              </span>
            )}
          </div>
        )}

        {launchDate && (
          <div
            className={cn(
              "mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono tracking-wide",
              isDark
                ? "bg-[#0B363C] text-[#92DCE2] border border-[#1A6872]"
                : isTeal
                ? "bg-white/10 text-[#DEF7F9] border border-white/20"
                : "bg-[#F2F2F2] text-[#1A6872] border border-[#0B6377]/40"
            )}
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full animate-pulse motion-reduce:animate-none",
                isDark
                  ? "bg-[#35BDC8]"
                  : isTeal
                  ? "bg-[#DEF7F9]"
                  : "bg-[#0B6377]"
              )}
              aria-hidden="true"
            />
            Lançamento previsto: {launchDate}
          </div>
        )}
      </div>
    </section>
  )
}

export { WaitlistSection }
export type { WaitlistSectionProps }
