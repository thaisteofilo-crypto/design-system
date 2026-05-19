import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Smartphone,
  Search,
  Home,
  Plus,
  Bell,
  User,
  type LucideIcon,
} from "lucide-react"

interface DesktopMockData {
  userName: string
  userHandle: string
  followingCount: string
}

interface AppShowcaseSectionProps {
  badge?: string
  title: string
  subtitle?: string
  cta: { label: string; href?: string; icon?: LucideIcon }
  desktopMock?: DesktopMockData
  variant?: "dark" | "light"
  reversed?: boolean
  className?: string
}

const TILE_GRADIENTS = [
  "from-[#8B3D17] to-[#DD560D]",
  "from-[#BF505C] to-[#C72211]",
  "from-[#114F56] to-[#0B363C]",
  "from-[#0B6377] to-[#35BDC8]",
  "from-[#707C36] to-[#9B6C22]",
  "from-[#1A6872] to-[#0B363C]",
]

const DEFAULT_DESKTOP_MOCK: DesktopMockData = {
  userName: "Laura",
  userHandle: "@laura",
  followingCount: "1.1K Following",
}

function DesktopMock({
  user,
  isDark,
  className,
}: {
  user: DesktopMockData
  isDark: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border shadow-2xl overflow-hidden",
        isDark
          ? "bg-[#0B363C] border-[#1A6872]"
          : "bg-white border-[#0B6377]/40",
        className
      )}
    >
      {/* Top bar */}
      <div
        className={cn(
          "flex items-center gap-2 px-3 py-2.5 border-b",
          isDark
            ? "bg-black/30 border-[#1A6872]"
            : "bg-[#F2F2F2] border-[#0B6377]/30"
        )}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C72211]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#9B6C22]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#707C36]" />
        </div>
        <div
          className={cn(
            "flex-1 mx-3 px-2 py-1 rounded-md text-[10px] inline-flex items-center gap-1",
            isDark
              ? "bg-[#1A6872]/40 text-[#92DCE2]"
              : "bg-white text-[#114F56] border border-[#0B6377]/30"
          )}
        >
          <Search className="h-3 w-3" aria-hidden="true" />
          <span>Search...</span>
        </div>
        <span
          className={cn(
            "text-[10px] px-2 py-1 rounded-md font-medium",
            isDark
              ? "bg-[#35BDC8] text-black"
              : "bg-[#0B6377] text-white"
          )}
        >
          Create
        </span>
      </div>

      {/* Profile area */}
      <div className="p-6 flex flex-col items-center gap-1">
        <div
          className="h-12 w-12 rounded-full bg-gradient-to-br from-[#8B3D17] to-[#DD560D]"
          aria-hidden="true"
        />
        <p
          className={cn(
            "text-sm font-medium mt-1",
            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
          )}
        >
          {user.userName}
        </p>
        <p
          className={cn(
            "text-[10px]",
            isDark ? "text-[#92DCE2]" : "text-[#114F56]"
          )}
        >
          {user.userHandle} &middot; {user.followingCount}
        </p>
        <span
          className={cn(
            "mt-2 text-[10px] px-3 py-1 rounded-full border",
            isDark
              ? "border-[#35BDC8] text-[#DEF7F9]"
              : "border-[#0B6377] text-[#0B6377]"
          )}
        >
          Edit Profile
        </span>
      </div>

      {/* 4-col grid of tiles */}
      <div className="grid grid-cols-4 gap-1 px-2 pb-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "aspect-square rounded-md bg-gradient-to-br",
              TILE_GRADIENTS[i % TILE_GRADIENTS.length]
            )}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  )
}

function PhoneMock({
  isDark,
  className,
}: {
  isDark: boolean
  className?: string
}) {
  const navIcons: LucideIcon[] = [Home, Search, Plus, Bell, User]

  return (
    <div
      className={cn(
        "relative rounded-[2rem] border-[5px] shadow-2xl overflow-hidden aspect-[9/19]",
        isDark
          ? "border-[#1A6872] bg-black"
          : "border-[#1A6872] bg-white",
        className
      )}
    >
      {/* Status bar */}
      <div
        className={cn(
          "flex items-center justify-between px-4 py-2 text-[9px] font-medium",
          isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
        )}
      >
        <span>9:41</span>
        <span className="flex gap-0.5 items-center" aria-hidden="true">
          <span className="h-1 w-1 rounded-full bg-current" />
          <span className="h-1 w-1 rounded-full bg-current" />
          <span className="h-1 w-1 rounded-full bg-current" />
        </span>
      </div>

      {/* Search */}
      <div className="px-3 mb-2">
        <div
          className={cn(
            "flex items-center gap-1 px-2 py-1.5 rounded-full text-[9px]",
            isDark
              ? "bg-[#0B363C] text-[#92DCE2]"
              : "bg-[#F2F2F2] text-[#114F56]"
          )}
        >
          <Search className="h-2.5 w-2.5" aria-hidden="true" />
          <span>Search Elements</span>
        </div>
      </div>

      {/* 2-col grid */}
      <div className="grid grid-cols-2 gap-1.5 px-2 mb-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "aspect-[3/4] rounded bg-gradient-to-br",
              TILE_GRADIENTS[i % TILE_GRADIENTS.length]
            )}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Bottom nav */}
      <div
        className={cn(
          "absolute bottom-0 inset-x-0 flex items-center justify-around py-2 border-t",
          isDark
            ? "border-[#1A6872] bg-black"
            : "border-[#0B6377]/40 bg-white"
        )}
      >
        {navIcons.map((Icon, i) => (
          <Icon
            key={i}
            className={cn(
              "h-3 w-3",
              isDark ? "text-[#92DCE2]" : "text-[#114F56]"
            )}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  )
}

function AppShowcaseSection({
  badge,
  title,
  subtitle,
  cta,
  desktopMock = DEFAULT_DESKTOP_MOCK,
  variant = "dark",
  reversed = false,
  className,
}: AppShowcaseSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()
  const Icon = cta.icon

  return (
    <section
      aria-labelledby={titleId}
      className={cn(
        "w-full px-6 py-20 md:py-32 overflow-hidden",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={cn(
            "grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center",
            reversed && "lg:[&>*:first-child]:order-2"
          )}
        >
          {/* Text column */}
          <div className="flex flex-col gap-4 max-w-md">
            {badge && (
              <Badge
                variant="outline"
                className={cn(
                  "self-start",
                  isDark
                    ? "bg-[#0B363C] border-[#35BDC8] text-[#DEF7F9]"
                    : "bg-[#DEF7F9] border-[#0B6377] text-[#0B6377]"
                )}
              >
                {badge}
              </Badge>
            )}
            <h2
              id={titleId}
              className="text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
              style={{
                fontFamily: "var(--heading)",
                color: isDark ? "#F2F2F2" : "#090E17",
              }}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={cn(
                  "text-base md:text-lg",
                  isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                )}
                style={{ fontFamily: "var(--sans)" }}
              >
                {subtitle}
              </p>
            )}
            <div className="mt-4">
              <Button
                size="lg"
                nativeButton={!cta.href}
                render={cta.href ? <a href={cta.href} /> : undefined}
                className={cn(
                  "rounded-full px-6 focus-visible:outline-2 focus-visible:outline-offset-2",
                  isDark
                    ? "bg-white text-black hover:bg-[#DEF7F9] focus-visible:outline-[#35BDC8]"
                    : "bg-[#0B6377] text-white hover:bg-[#114F56] focus-visible:outline-[#0B6377]"
                )}
              >
                {Icon && <Icon className="h-4 w-4 mr-2" aria-hidden="true" />}
                {cta.label}
              </Button>
            </div>
          </div>

          {/* Mockup column */}
          <figure className="relative h-[420px] md:h-[480px] m-0">
            <figcaption className="sr-only">
              Mockup do app no celular e na web
            </figcaption>
            <DesktopMock
              user={desktopMock}
              isDark={isDark}
              className="absolute right-0 top-8 w-[85%]"
            />
            <PhoneMock
              isDark={isDark}
              className="absolute left-0 bottom-0 w-[180px] md:w-[220px] -rotate-2"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}

export { AppShowcaseSection }
export type { AppShowcaseSectionProps, DesktopMockData }
