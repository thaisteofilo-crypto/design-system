import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, Clock } from "lucide-react"

const TAG_COLORS = [
  "#0B6377", // Iara
  "#8B3D17", // Barro
  "#9B6C22", // Mel
  "#707C36", // Mata
  "#BF505C", // Jambo
  "#DD560D", // Brasa
]

interface BlogPost {
  title: string
  excerpt: string
  href: string
  category?: string
  date: string
  readTime?: string
  author?: { name: string; role?: string }
  image?: string
  featured?: boolean
}

interface BlogPreviewSectionProps {
  badge?: string
  title?: string
  subtitle?: string
  posts: BlogPost[]
  cta?: { label: string; href?: string }
  variant?: "light" | "dark"
  className?: string
}

function BlogPreviewSection({
  badge,
  title,
  subtitle,
  posts,
  cta,
  variant = "light",
  className,
}: BlogPreviewSectionProps) {
  const isDark = variant === "dark"
  const titleId = React.useId()

  const featured = posts.find((p) => p.featured)
  const rest = posts.filter((p) => p !== featured)

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-black dark" : "bg-white",
        className
      )}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3 max-w-2xl">
            {badge && (
              <Badge
                variant="outline"
                className={cn(
                  "self-start text-xs tracking-widest uppercase px-3 font-medium font-mono",
                  isDark
                    ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]"
                    : "border-[#0B6377] text-[#0B6377] bg-[#DEF7F9]"
                )}
              >
                {badge}
              </Badge>
            )}
            {title && (
              <h2
                id={titleId}
                className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight"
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
                  "text-base md:text-lg leading-relaxed",
                  isDark ? "text-[#92DCE2]" : "text-[#114F56]"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
          {cta && (
            <a
              href={cta.href}
              className={cn(
                "group inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 rounded-md px-1 py-0.5",
                isDark
                  ? "text-[#35BDC8] hover:text-[#92DCE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#35BDC8]"
                  : "text-[#0B6377] hover:text-[#114F56] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B6377]"
              )}
            >
              {cta.label}
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured card — spans 2 cols */}
          {featured && (
            <a
              href={featured.href}
              className={cn(
                "group lg:col-span-2 lg:row-span-2 flex flex-col rounded-2xl border overflow-hidden transition-all",
                isDark
                  ? "border-[#1A6872] bg-[#0B363C]/40 hover:border-[#35BDC8]"
                  : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                isDark ? "focus-visible:outline-[#35BDC8]" : "focus-visible:outline-[#0B6377]"
              )}
            >
              <div
                className={cn(
                  "aspect-[16/9] w-full overflow-hidden",
                  isDark ? "bg-[#0B363C]" : "bg-[#F2F2F2]"
                )}
              >
                {featured.image ? (
                  <img
                    src={featured.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div
                    className={cn(
                      "h-full w-full flex items-center justify-center",
                      isDark ? "bg-gradient-to-br from-[#0B363C] to-[#114F56]" : "bg-gradient-to-br from-[#DEF7F9] to-[#92DCE2]"
                    )}
                  >
                    <span
                      className={cn(
                        "text-6xl font-normal opacity-30",
                        isDark ? "text-[#35BDC8]" : "text-[#0B6377]"
                      )}
                      style={{ fontFamily: "var(--heading)" }}
                      aria-hidden="true"
                    >
                      {featured.title.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col gap-3 p-6 md:p-8">
                <div className="flex items-center gap-3 flex-wrap">
                  {featured.category && (
                    <span
                      className="text-[10px] font-bold uppercase tracking-widest font-mono"
                      style={{ color: TAG_COLORS[0] }}
                    >
                      {featured.category}
                    </span>
                  )}
                  <span
                    className={cn(
                      "text-xs",
                      isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                    )}
                  >
                    {featured.date}
                  </span>
                  {featured.readTime && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-xs",
                        isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                      )}
                    >
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {featured.readTime}
                    </span>
                  )}
                </div>
                <h3
                  className="text-2xl md:text-3xl font-normal tracking-tight leading-tight"
                  style={{
                    fontFamily: "var(--heading)",
                    color: isDark ? "#F2F2F2" : "#090E17",
                  }}
                >
                  {featured.title}
                </h3>
                <p
                  className={cn(
                    "text-base leading-relaxed",
                    isDark ? "text-[#DEF7F9]/90" : "text-[#114F56]"
                  )}
                >
                  {featured.excerpt}
                </p>
                {featured.author && (
                  <div className="mt-auto pt-4 flex items-center gap-3">
                    <div
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold",
                        isDark
                          ? "bg-[#35BDC8]/20 text-[#35BDC8]"
                          : "bg-[#0B6377]/15 text-[#0B6377]"
                      )}
                      aria-hidden="true"
                    >
                      {featured.author.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span
                        className={cn(
                          "text-sm font-semibold",
                          isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
                        )}
                      >
                        {featured.author.name}
                      </span>
                      {featured.author.role && (
                        <span
                          className={cn(
                            "text-xs",
                            isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                          )}
                        >
                          {featured.author.role}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </a>
          )}

          {/* Side cards */}
          {rest.map((post, i) => (
            <a
              key={i}
              href={post.href}
              className={cn(
                "group flex flex-col rounded-2xl border p-5 transition-all",
                isDark
                  ? "border-[#1A6872] bg-[#0B363C]/40 hover:border-[#35BDC8]"
                  : "border-[#0B6377]/40 bg-white hover:border-[#0B6377]",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                isDark ? "focus-visible:outline-[#35BDC8]" : "focus-visible:outline-[#0B6377]"
              )}
            >
              <div className="flex items-center gap-3 flex-wrap mb-3">
                {post.category && (
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest font-mono"
                    style={{ color: TAG_COLORS[(i + 1) % TAG_COLORS.length] }}
                  >
                    {post.category}
                  </span>
                )}
                <span
                  className={cn(
                    "text-xs",
                    isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                  )}
                >
                  {post.date}
                </span>
              </div>
              <h3
                className={cn(
                  "text-lg md:text-xl font-normal tracking-tight leading-snug mb-2 transition-colors",
                  isDark
                    ? "text-[#F2F2F2] group-hover:text-[#35BDC8]"
                    : "text-[#090E17] group-hover:text-[#0B6377]"
                )}
                style={{ fontFamily: "var(--heading)" }}
              >
                {post.title}
              </h3>
              <p
                className={cn(
                  "text-sm leading-relaxed line-clamp-2",
                  isDark ? "text-[#DEF7F9]/85" : "text-[#114F56]"
                )}
              >
                {post.excerpt}
              </p>
              {post.readTime && (
                <span
                  className={cn(
                    "mt-3 inline-flex items-center gap-1 text-xs",
                    isDark ? "text-[#92DCE2]" : "text-[#1A6872]"
                  )}
                >
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {post.readTime}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export { BlogPreviewSection }
export type { BlogPreviewSectionProps, BlogPost }
