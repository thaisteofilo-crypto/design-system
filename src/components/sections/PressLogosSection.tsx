import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

// Rotating accent colors for the colored-on-hover state
const PRESS_PALETTE_LIGHT = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
  "#C72211", // Urucum
  "#BF505C", // Jambo
  "#DD560D", // Brasa
]

const PRESS_PALETTE_DARK = [
  "#35BDC8", // Jala
  "#DD560D", // Brasa
  "#92DCE2", // Maré
  "#9B6C22", // Mel
  "#BF505C", // Jambo
  "#C72211", // Urucum
]

interface PressOutlet {
  name: string
  quote?: string
}

interface PressLogosSectionProps {
  eyebrow?: string
  outlets: PressOutlet[]
  variant?: "light" | "dark"
  className?: string
}

function PressLogosSection({
  eyebrow,
  outlets,
  variant = "light",
  className,
}: PressLogosSectionProps) {
  const isDark = variant === "dark"
  const palette = isDark ? PRESS_PALETTE_DARK : PRESS_PALETTE_LIGHT
  const eyebrowId = React.useId()

  const hasQuotes = outlets.some((o) => o.quote)

  return (
    <section
      className={cn(
        "w-full px-6 py-16 md:py-20",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
      aria-labelledby={eyebrow ? eyebrowId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        {eyebrow && (
          <div className="mb-10 flex flex-col items-center text-center gap-3">
            <Badge
              variant="outline"
              className={cn(
                "text-[11px] tracking-widest uppercase px-3 font-bold font-mono",
                isDark
                  ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                  : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
              )}
            >
              Imprensa
            </Badge>
            <h2
              id={eyebrowId}
              className="text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight max-w-2xl"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#F2F2F2" : "#090E17",
              }}
            >
              {eyebrow}
            </h2>
          </div>
        )}

        {hasQuotes ? (
          // Variant with quotes: grid 2 columns with featured pull-quotes
          <ul
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 gap-6",
              !eyebrow && "mt-0"
            )}
          >
            {outlets.map((outlet, i) => {
              const color = palette[i % palette.length]
              return (
                <li
                  key={`${outlet.name}-${i}`}
                  className={cn(
                    "group rounded-2xl border p-6 transition-colors",
                    isDark
                      ? "border-[#1A6872] bg-[#0B363C]/40 hover:border-[#35BDC8]"
                      : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]"
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "block text-xl md:text-2xl font-normal tracking-tight transition-colors duration-200",
                        isDark
                          ? "text-[#92DCE2]/60 group-hover:text-[var(--press-color)]"
                          : "text-[#5E5E5E] group-hover:text-[var(--press-color)]"
                      )}
                      style={
                        {
                          fontFamily: "var(--heading)",
                          ["--press-color" as never]: color,
                        } as React.CSSProperties
                      }
                    >
                      {outlet.name}
                    </span>
                    <span
                      className={cn(
                        "inline-block w-2 h-2 rounded-full transition-opacity opacity-30 group-hover:opacity-100"
                      )}
                      style={{ background: color }}
                      aria-hidden="true"
                    />
                  </div>
                  {outlet.quote && (
                    <p
                      className={cn(
                        "mt-4 text-base leading-relaxed italic",
                        isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                      )}
                      style={{ fontFamily: "var(--heading)" }}
                    >
                      &ldquo;{outlet.quote}&rdquo;
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          // Default variant: horizontal flex row of outlet names
          <ul
            className={cn(
              "flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14"
            )}
            aria-label="Veículos de imprensa"
          >
            {outlets.map((outlet, i) => {
              const color = palette[i % palette.length]
              return (
                <li key={`${outlet.name}-${i}`} className="group">
                  <span
                    className={cn(
                      "block text-xl md:text-2xl lg:text-3xl font-normal tracking-tight transition-colors duration-200",
                      isDark
                        ? "text-[#92DCE2]/55 group-hover:text-[var(--press-color)]"
                        : "text-[#5E5E5E] group-hover:text-[var(--press-color)]"
                    )}
                    style={
                      {
                        fontFamily: "var(--heading)",
                        ["--press-color" as never]: color,
                      } as React.CSSProperties
                    }
                  >
                    {outlet.name}
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

export { PressLogosSection }
export type { PressLogosSectionProps, PressOutlet }
