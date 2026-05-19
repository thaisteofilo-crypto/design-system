import * as React from "react"
import { cn } from "@/lib/utils"
import { Search, Sparkles, ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface TrendingItem {
  label: string
  href?: string
}

interface ColorItem {
  hex: string
  label?: string
}

interface CategoryItem {
  label: string
  gradient?: string
}

interface SearchPaletteSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  searchPlaceholder?: string
  trending: TrendingItem[]
  colors: ColorItem[]
  categories?: CategoryItem[]
  variant?: "dark" | "light"
  className?: string
}

const CATEGORY_GRADIENTS = [
  "from-[#8B3D17] to-[#DD560D]",
  "from-[#0B6377] to-[#35BDC8]",
  "from-[#BF505C] to-[#C72211]",
  "from-[#707C36] to-[#9B6C22]",
  "from-[#114F56] to-[#0B363C]",
  "from-[#DEF7F9] to-[#92DCE2]",
]

function SearchPaletteSection({
  badge,
  title,
  subtitle,
  searchPlaceholder = "Buscar inspiração...",
  trending,
  colors,
  categories,
  variant = "dark",
  className,
}: SearchPaletteSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()
  const searchId = React.useId()
  const hasHeader = Boolean(badge || title || subtitle)

  return (
    <section
      className={cn(
        "relative w-full px-6 py-20 md:py-28 overflow-hidden",
        isDark
          ? "bg-gradient-to-b from-black via-[#0B363C]/30 to-black"
          : "bg-white",
        className
      )}
      aria-labelledby={title ? titleId : undefined}
    >
      {/* Decorative blur orbs */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {isDark ? (
          <>
            <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-[#35BDC8]/10 blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-[#0B6377]/20 blur-3xl" />
          </>
        ) : (
          <>
            <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-[#DEF7F9]/60 blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-[#92DCE2]/40 blur-3xl" />
          </>
        )}
      </div>

      {/* Optional header */}
      {hasHeader && (
        <div className="relative mb-12 flex flex-col items-center text-center gap-4 max-w-3xl mx-auto">
          {badge && (
            <Badge
              variant="outline"
              className={cn(
                isDark
                  ? "border-[#35BDC8] bg-[#0B363C]/60 text-[#DEF7F9]"
                  : "border-[#0B6377] bg-[#DEF7F9] text-[#0B6377]"
              )}
            >
              {badge}
            </Badge>
          )}
          {title && (
            <h2
              id={titleId}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight"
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
                "text-base md:text-lg leading-relaxed max-w-2xl",
                isDark ? "text-[#92DCE2]" : "text-[#114F56]"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Floating palette */}
      <div
        className={cn(
          "relative mx-auto max-w-2xl rounded-3xl backdrop-blur-xl border shadow-2xl",
          isDark
            ? "bg-[#0B363C]/95 border-[#1A6872]/60"
            : "bg-white border-[#0B6377]/40"
        )}
      >
        {/* Search input pill */}
        <div className="p-2">
          <label htmlFor={searchId} className="sr-only">
            Buscar
          </label>
          <div
            className={cn(
              "flex items-center gap-2 px-4 py-3 rounded-full border transition-colors",
              isDark
                ? "bg-black/40 border-[#1A6872] focus-within:border-[#35BDC8]"
                : "bg-[#F2F2F2] border-[#0B6377]/40 focus-within:border-[#0B6377]"
            )}
          >
            <Search
              className="h-4 w-4 shrink-0"
              style={{ color: isDark ? "#35BDC8" : "#0B6377" }}
              aria-hidden="true"
            />
            <input
              id={searchId}
              type="text"
              placeholder={searchPlaceholder}
              className={cn(
                "flex-1 bg-transparent outline-none text-sm border-0 ring-0",
                isDark
                  ? "text-[#DEF7F9] placeholder:text-[#92DCE2]/60"
                  : "text-[#090E17] placeholder:text-[#114F56]/60"
              )}
            />
            <Sparkles
              className="h-4 w-4 shrink-0"
              style={{ color: isDark ? "#35BDC8" : "#0B6377" }}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="px-4 pb-5 space-y-5">
          {/* Trending */}
          {trending.length > 0 && (
            <div>
              <h3
                className={cn(
                  "text-sm font-medium mb-2",
                  isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                )}
              >
                Trending
              </h3>
              <div className="flex flex-wrap gap-2">
                {trending.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors",
                      isDark
                        ? "border-[#1A6872] bg-black/30 text-[#DEF7F9] hover:bg-[#1A6872]/50 hover:border-[#35BDC8]"
                        : "border-[#0B6377]/40 bg-white text-[#090E17] hover:bg-[#DEF7F9] hover:border-[#0B6377]"
                    )}
                  >
                    <ArrowUpRight
                      className="h-3 w-3 shrink-0"
                      style={{ color: isDark ? "#35BDC8" : "#0B6377" }}
                      aria-hidden="true"
                    />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {colors.length > 0 && (
            <div>
              <h3
                className={cn(
                  "text-sm font-medium mb-2",
                  isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                )}
              >
                Colors
              </h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color.hex}
                    type="button"
                    aria-label={color.label ? `Cor ${color.label} ${color.hex}` : `Cor ${color.hex}`}
                    className={cn(
                      "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors",
                      isDark
                        ? "border-[#1A6872] bg-black/30 text-[#DEF7F9] hover:bg-[#1A6872]/50 hover:border-[#35BDC8]"
                        : "border-[#0B6377]/40 bg-white text-[#090E17] hover:bg-[#DEF7F9] hover:border-[#0B6377]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full ring-1",
                        isDark ? "ring-white/20" : "ring-black/10"
                      )}
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs uppercase tracking-wider">
                      {color.hex}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          {categories && categories.length > 0 && (
            <div>
              <h3
                className={cn(
                  "text-sm font-medium mb-2",
                  isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                )}
              >
                Categories
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {categories.map((cat, index) => {
                  const gradient =
                    cat.gradient ||
                    CATEGORY_GRADIENTS[index % CATEGORY_GRADIENTS.length]
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-xl border text-left transition-colors",
                        isDark
                          ? "bg-black/30 border-[#1A6872]/50 hover:border-[#35BDC8]"
                          : "bg-white border-[#0B6377]/40 hover:border-[#0B6377] hover:bg-[#DEF7F9]/50"
                      )}
                    >
                      <div
                        className={cn(
                          "h-10 w-10 rounded-lg bg-gradient-to-br shrink-0",
                          gradient
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm font-medium truncate",
                          isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                        )}
                      >
                        {cat.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export { SearchPaletteSection }
export type {
  SearchPaletteSectionProps,
  TrendingItem,
  ColorItem,
  CategoryItem,
}
