import * as React from "react"
import { cn } from "@/lib/utils"

interface ChangelogEntry {
  date: string
  title: string
  description: string
  href?: string
  linkLabel?: string
  imageSrc?: string
  imageAlt?: string
  featured?: boolean
}

interface ChangelogSectionProps {
  heading?: string
  entries: ChangelogEntry[]
  variant?: "light" | "dark"
  className?: string
}

function ChangelogSection({
  heading = "What's new?",
  entries,
  variant = "light",
  className,
}: ChangelogSectionProps) {
  const isDark = variant === "dark"
  const headingId = React.useId()

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-[#090E17]" : "bg-[#F2F2F2]",
        className
      )}
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-4xl">
        {/* Page heading */}
        <h1
          id={headingId}
          className={cn(
            "text-4xl md:text-5xl lg:text-6xl mb-14 md:mb-20 leading-tight",
            isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
          )}
          style={{ fontFamily: "var(--heading)" }}
        >
          {heading}
        </h1>

        {/* Entry list */}
        <ol className="list-none m-0 p-0" aria-label="Changelog entries">
          {entries.map((entry, index) => {
            const isFirst = index === 0
            const featuredBadge = entry.featured ?? false

            const dateBadge = (
              <span
                className={cn(
                  "inline-block rounded-lg px-3 py-1 text-sm font-mono whitespace-nowrap",
                  featuredBadge
                    ? isDark
                      ? "bg-[#35BDC8] text-[#090E17]"
                      : "bg-[#0B6377] text-[#F2F2F2]"
                    : isDark
                    ? "bg-[#0B363C] text-[#92DCE2]"
                    : "bg-[#E7E7E7] text-[#090E17]/60"
                )}
              >
                {entry.date}
              </span>
            )

            return (
              <li key={index}>
                {/* Separator — skip before the first entry */}
                {!isFirst && (
                  <div
                    className={cn(
                      "border-t my-10 md:my-14",
                      isDark ? "border-[#1A6872]" : "border-[#D4D4D4]"
                    )}
                    role="separator"
                  />
                )}

                <div className="flex flex-col sm:flex-row gap-6 sm:gap-10">
                  {/* Left: date column */}
                  <div className="sm:w-[120px] sm:flex-shrink-0 sm:pt-1">
                    {dateBadge}
                  </div>

                  {/* Right: content column */}
                  <div className="flex-1 min-w-0">
                    <h2
                      className={cn(
                        "text-xl md:text-2xl font-semibold mb-3 leading-snug",
                        isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                      )}
                      style={{ fontFamily: "var(--heading)" }}
                    >
                      {entry.title}
                    </h2>

                    <p
                      className={cn(
                        "text-base leading-relaxed mb-4",
                        isDark ? "text-[#DEF7F9]" : "text-[#090E17]/75"
                      )}
                    >
                      {entry.description}
                    </p>

                    {entry.href && (
                      <a
                        href={entry.href}
                        className={cn(
                          "inline-flex items-center gap-1.5 text-sm font-medium transition-opacity hover:opacity-70",
                          isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
                        )}
                      >
                        {entry.linkLabel ?? "See changes"}
                        <span aria-hidden="true">→</span>
                      </a>
                    )}

                    {entry.imageSrc && (
                      <div className="mt-5 rounded-2xl overflow-hidden">
                        <img
                          src={entry.imageSrc}
                          alt={entry.imageAlt ?? entry.title}
                          className="w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export { ChangelogSection }
export type { ChangelogSectionProps, ChangelogEntry }
