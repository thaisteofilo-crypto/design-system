import { ArrowRight, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface ActivityUser {
  name: string
  initials: string
  color?: string
}

interface ActivityItem {
  user: ActivityUser
  action: string
  target?: string
  time: string
  icon?: LucideIcon
}

interface ActivityFeedProps {
  title?: string
  items: ActivityItem[]
  limit?: number
  cta?: { label: string; href?: string; onClick?: () => void }
  variant?: "light" | "dark"
  className?: string
}

const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #0B6377, #35BDC8)",
  "linear-gradient(135deg, #8B3D17, #DD560D)",
  "linear-gradient(135deg, #707C36, #9B6C22)",
  "linear-gradient(135deg, #BF505C, #C72211)",
  "linear-gradient(135deg, #1A6872, #92DCE2)",
  "linear-gradient(135deg, #114F56, #2CA0AB)",
]

function hashName(name: string) {
  let h = 0
  for (let i = 0; i < name.length; i++) {
    h = (h << 5) - h + name.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function ActivityFeed({
  title = "Atividade recente",
  items,
  limit,
  cta,
  variant = "light",
  className,
}: ActivityFeedProps) {
  const isDark = variant === "dark"
  const visible = typeof limit === "number" ? items.slice(0, limit) : items

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border transition-colors",
        isDark
          ? "border-[#1A6872] bg-[#0B363C]"
          : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]/60",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 px-5 py-4 md:px-6",
          isDark ? "border-b border-[#1A6872]" : "border-b border-[#0B6377]/20"
        )}
      >
        <h3
          className={cn(
            "text-sm font-medium",
            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
          )}
        >
          {title}
        </h3>
        {cta ? (
          cta.href ? (
            <a
              href={cta.href}
              className={cn(
                "inline-flex items-center gap-1 font-mono text-xs transition-colors",
                isDark
                  ? "text-[#35BDC8] hover:text-[#92DCE2]"
                  : "text-[#0B6377] hover:text-[#114F56]"
              )}
            >
              {cta.label}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={cta.onClick}
              className={cn(
                "inline-flex items-center gap-1 font-mono text-xs transition-colors",
                isDark
                  ? "text-[#35BDC8] hover:text-[#92DCE2]"
                  : "text-[#0B6377] hover:text-[#114F56]"
              )}
            >
              {cta.label}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          )
        ) : null}
      </div>

      <ul
        className={cn(
          "flex flex-col divide-y",
          isDark ? "divide-[#1A6872]" : "divide-[#0B6377]/10"
        )}
      >
        {visible.map((item, i) => {
          const Icon = item.icon
          const gradient =
            item.user.color ??
            AVATAR_GRADIENTS[hashName(item.user.name) % AVATAR_GRADIENTS.length]
          return (
            <li
              key={`${item.user.name}-${i}`}
              className={cn(
                "flex items-start gap-3 px-5 py-3 transition-colors md:px-6",
                isDark
                  ? "hover:bg-[#1A6872]/30"
                  : "hover:bg-[#DEF7F9]/40"
              )}
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs text-white"
                style={{ background: gradient }}
                aria-hidden="true"
              >
                {item.user.initials}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p
                  className={cn(
                    "text-sm leading-snug",
                    isDark ? "text-[#DEF7F9]" : "text-[#090E17]"
                  )}
                >
                  <span className="font-medium">{item.user.name}</span>{" "}
                  <span
                    className={isDark ? "text-[#92DCE2]" : "text-[#114F56]"}
                  >
                    {item.action}
                  </span>
                  {item.target ? (
                    <>
                      {" "}
                      <span className="font-medium">{item.target}</span>
                    </>
                  ) : null}
                </p>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    isDark ? "text-[#92DCE2]/80" : "text-[#114F56]"
                  )}
                >
                  {item.time}
                </span>
              </div>
              {Icon ? (
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                    isDark
                      ? "bg-[#1A6872]/50 text-[#92DCE2]"
                      : "bg-[#F2F2F2] text-[#114F56]"
                  )}
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { ActivityFeed }
export type { ActivityFeedProps, ActivityItem, ActivityUser }
