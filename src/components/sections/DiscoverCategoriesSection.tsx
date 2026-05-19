import * as React from "react"
import { cn } from "@/lib/utils"
import { Search, Sparkles, BadgeCheck } from "lucide-react"

interface NavLinkItem {
  label: string
  href?: string
  active?: boolean
}

interface CategoryItem {
  label: string
  active?: boolean
}

interface Cluster {
  title: string
  username: string
  verified?: boolean
  gradient?: string
  letter?: string
}

interface DiscoverCategoriesSectionProps {
  logo?: string
  navLinks?: NavLinkItem[]
  searchPlaceholder?: string
  ctaPrimary?: { label: string; href?: string }
  ctaSecondary?: { label: string; href?: string }
  categories: CategoryItem[]
  clustersTitle?: string
  clusters: Cluster[]
  variant?: "dark" | "light"
  className?: string
}

const CLUSTER_GRADIENTS_DARK = [
  "from-[#8B3D17] to-[#DD560D]",
  "from-[#0B363C] to-[#1A6872]",
  "from-[#BF505C] to-[#C72211]",
  "from-[#707C36] to-[#9B6C22]",
  "from-[#0B6377] to-[#35BDC8]",
  "from-[#114F56] to-[#0B363C]",
]

const CLUSTER_GRADIENTS_LIGHT = [
  "from-[#DEF7F9] to-[#92DCE2]",
  "from-[#F2F2F2] to-[#DEF7F9]",
  "from-[#92DCE2] to-[#35BDC8]",
  "from-[#DEF7F9] to-[#77C5D5]",
  "from-[#F2F2F2] to-[#92DCE2]",
  "from-[#77C5D5] to-[#35BDC8]",
]

const HIDE_SCROLLBAR =
  "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"

function DiscoverCategoriesSection({
  logo = "IARA",
  navLinks = [],
  searchPlaceholder = "Try 'diagrams depicting sound'",
  ctaPrimary = { label: "Sign Up", href: "#" },
  ctaSecondary = { label: "Log In", href: "#" },
  categories,
  clustersTitle = "Clusters",
  clusters,
  variant = "dark",
  className,
}: DiscoverCategoriesSectionProps) {
  const isDark = variant === "dark"
  const searchId = React.useId()
  const headingId = React.useId()
  const gradients = isDark ? CLUSTER_GRADIENTS_DARK : CLUSTER_GRADIENTS_LIGHT

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "w-full",
        isDark ? "bg-black" : "bg-white",
        className
      )}
    >
      {/* 1. Top bar */}
      <header
        className={cn(
          "w-full border-b",
          isDark ? "bg-black border-[#1A6872]" : "bg-white border-[#0B6377]/40"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center gap-4 md:gap-6">
          {/* Logo */}
          <a
            href="#"
            aria-label={`Ir para home — ${logo}`}
            className={cn(
              "text-lg md:text-xl tracking-tight shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm",
              isDark
                ? "text-[#F2F2F2] focus-visible:outline-[#35BDC8]"
                : "text-[#090E17] focus-visible:outline-[#0B6377]"
            )}
            style={{ fontFamily: "var(--heading)" }}
          >
            {logo}
            <span aria-hidden="true">©</span>
          </a>

          {/* Nav links */}
          {navLinks.length > 0 && (
            <nav aria-label="Navegação principal" className="hidden md:block">
              <ul className="flex items-center gap-1" role="list">
                {navLinks.map((link, i) => (
                  <li key={`${link.label}-${i}`}>
                    <a
                      href={link.href ?? "#"}
                      aria-current={link.active ? "page" : undefined}
                      className={cn(
                        "px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                        isDark
                          ? cn(
                              "focus-visible:outline-[#35BDC8]",
                              link.active
                                ? "text-[#F2F2F2] font-medium"
                                : "text-[#92DCE2] hover:text-[#F2F2F2]"
                            )
                          : cn(
                              "focus-visible:outline-[#0B6377]",
                              link.active
                                ? "text-[#090E17] font-medium"
                                : "text-[#1A6872] hover:text-[#090E17]"
                            )
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Search input (visual only) */}
          <div className="flex-1 flex justify-center max-w-xl mx-auto">
            <label htmlFor={searchId} className="sr-only">
              Buscar
            </label>
            <div
              className={cn(
                "w-full flex items-center gap-2 h-10 px-4 rounded-full border transition-colors",
                isDark
                  ? "bg-[#0B363C] border-[#1A6872] hover:border-[#35BDC8]/60"
                  : "bg-[#F2F2F2] border-[#0B6377]/40 hover:border-[#0B6377]"
              )}
            >
              <Search
                className={cn(
                  "h-4 w-4 shrink-0",
                  isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                )}
                aria-hidden="true"
              />
              <input
                id={searchId}
                type="search"
                placeholder={searchPlaceholder}
                className={cn(
                  "flex-1 bg-transparent border-0 outline-none text-sm placeholder:truncate",
                  isDark
                    ? "text-[#DEF7F9] placeholder:text-[#92DCE2]/70"
                    : "text-[#090E17] placeholder:text-[#1A6872]"
                )}
              />
              <Sparkles
                className={cn(
                  "h-4 w-4 shrink-0",
                  isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
                )}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right CTAs */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            {ctaSecondary && (
              <a
                href={ctaSecondary.href ?? "#"}
                className={cn(
                  "hidden sm:inline-flex text-sm px-2 py-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                  isDark
                    ? "text-[#DEF7F9] hover:text-[#35BDC8] focus-visible:outline-[#35BDC8]"
                    : "text-[#090E17] hover:text-[#0B6377] focus-visible:outline-[#0B6377]"
                )}
              >
                {ctaSecondary.label}
              </a>
            )}
            {ctaPrimary && (
              <a
                href={ctaPrimary.href ?? "#"}
                className={cn(
                  "inline-flex items-center justify-center h-9 px-4 rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                  isDark
                    ? "bg-white text-black hover:bg-[#DEF7F9] focus-visible:outline-[#35BDC8]"
                    : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-[#0B6377]"
                )}
              >
                {ctaPrimary.label}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* 2. Tabs horizontais de categorias */}
      <div
        className={cn(
          "border-b",
          isDark ? "border-[#1A6872]" : "border-[#0B6377]/40"
        )}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div
            role="tablist"
            aria-label="Categorias"
            className={cn(
              "flex items-center gap-1 overflow-x-auto snap-x snap-mandatory",
              HIDE_SCROLLBAR
            )}
          >
            {categories.map((cat, i) => (
              <button
                key={`${cat.label}-${i}`}
                type="button"
                role="tab"
                aria-selected={cat.active ? true : false}
                tabIndex={cat.active ? 0 : -1}
                className={cn(
                  "snap-start shrink-0 px-3 md:px-4 py-3 text-sm whitespace-nowrap transition-colors border-b-2 -mb-px focus-visible:outline-2 focus-visible:outline-offset-2",
                  isDark
                    ? cn(
                        "focus-visible:outline-[#35BDC8]",
                        cat.active
                          ? "text-[#F2F2F2] border-[#35BDC8]"
                          : "text-[#92DCE2] border-transparent hover:text-[#F2F2F2]"
                      )
                    : cn(
                        "focus-visible:outline-[#0B6377]",
                        cat.active
                          ? "text-[#090E17] border-[#0B6377] font-medium"
                          : "text-[#1A6872] border-transparent hover:text-[#090E17]"
                      )
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Clusters */}
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <h2
          id={headingId}
          className={cn(
            "text-3xl md:text-4xl mb-6 md:mb-8",
            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
          )}
          style={{ fontFamily: "var(--heading)" }}
        >
          {clustersTitle}
        </h2>

        <div
          aria-label="Lista de clusters"
          className={cn(
            "flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6",
            HIDE_SCROLLBAR
          )}
        >
          {clusters.map((cluster, i) => {
            const gradient = cluster.gradient ?? gradients[i % gradients.length]
            const letter =
              cluster.letter ?? (cluster.title?.[0]?.toUpperCase() || "·")
            return (
              <article
                key={`${cluster.title}-${i}`}
                className="shrink-0 snap-start w-[220px] md:w-[260px]"
              >
                <div
                  className={cn(
                    "aspect-[5/4] rounded-2xl bg-gradient-to-br overflow-hidden flex items-center justify-center",
                    gradient
                  )}
                >
                  <span
                    className={cn(
                      "text-7xl md:text-8xl",
                      isDark ? "text-white/40" : "text-[#090E17]/30"
                    )}
                    style={{ fontFamily: "var(--heading)" }}
                    aria-hidden="true"
                  >
                    {letter}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-3 px-1">
                  <div
                    className={cn(
                      "h-7 w-7 rounded-full bg-gradient-to-br shrink-0",
                      gradient
                    )}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span
                      className={cn(
                        "text-sm font-medium truncate",
                        isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                      )}
                    >
                      {cluster.title}
                    </span>
                    <span
                      className={cn(
                        "text-xs inline-flex items-center gap-1 truncate",
                        isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                      )}
                    >
                      <span className="truncate">@{cluster.username}</span>
                      {cluster.verified && (
                        <BadgeCheck
                          className={cn(
                            "h-3 w-3 shrink-0",
                            isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
                          )}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export { DiscoverCategoriesSection }
export type {
  DiscoverCategoriesSectionProps,
  Cluster,
  CategoryItem,
  NavLinkItem,
}
