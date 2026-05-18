import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

interface NavLink {
  label: string
  href: string
}

interface NavSectionProps {
  logo?: React.ReactNode | string
  links?: NavLink[]
  cta?: { label: string; href?: string }
  variant?: "light" | "dark"
  className?: string
}

function NavSection({
  logo = "Brand",
  links = [],
  cta,
  variant = "light",
  className,
}: NavSectionProps) {
  const isDark = variant === "dark"

  return (
    <header
      className={cn(
        "w-full sticky top-0 z-50 backdrop-blur-md border-b",
        isDark
          ? "bg-[#090E17]/90 border-[#1A6872]"
          : "bg-white/90 border-[#92DCE2]/60",
        className
      )}
    >
      <nav
        className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between gap-6"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          {typeof logo === "string" ? (
            <span
              className={cn(
                "text-xl font-semibold tracking-tight",
                isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
              )}
              style={{ fontFamily: "var(--heading)" }}
            >
              {logo}
            </span>
          ) : (
            logo
          )}
        </div>

        {/* Center links — hidden on mobile */}
        {links.length > 0 && (
          <ul
            className="hidden md:flex items-center gap-1"
            role="list"
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                    isDark
                      ? "text-[#92DCE2] hover:text-[#DEF7F9] hover:bg-white/5"
                      : "text-[#090E17]/70 hover:text-[#090E17] hover:bg-[#F8F8F8]"
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        {/* Right: CTA + hamburger */}
        <div className="flex items-center gap-3">
          {cta && (
            <Button
              size="sm"
              className={cn(
                "hidden md:inline-flex px-5 text-sm font-semibold",
                isDark
                  ? "border border-[#35BDC8] text-[#35BDC8] bg-transparent hover:bg-[#35BDC8]/10"
                  : "bg-[#0B6377] text-white hover:bg-[#1A6872]"
              )}
              variant={isDark ? "outline" : "default"}
              nativeButton={!cta.href}
              render={cta.href ? <a href={cta.href} /> : undefined}
            >
              {cta.label}
            </Button>
          )}

          {/* Hamburger — decorative, mobile only */}
          <button
            type="button"
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors",
              isDark
                ? "text-[#92DCE2] hover:bg-white/5"
                : "text-[#090E17]/70 hover:bg-[#F8F8F8]"
            )}
            aria-label="Open menu"
            aria-expanded="false"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  )
}

export { NavSection }
export type { NavSectionProps, NavLink }
