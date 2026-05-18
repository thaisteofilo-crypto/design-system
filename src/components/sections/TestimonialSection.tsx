import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

// Secondary brand colors for avatar backgrounds
const AVATAR_PALETTE = [
  { bg: "#0B6377", text: "#F2F2F2" },
  { bg: "#8B3D17", text: "#F2F2F2" },
  { bg: "#9B6C22", text: "#F2F2F2" },
  { bg: "#C72211", text: "#F2F2F2" },
  { bg: "#707C36", text: "#F2F2F2" },
  { bg: "#BF505C", text: "#F2F2F2" },
  { bg: "#DD560D", text: "#F2F2F2" },
]

interface Testimonial {
  quote: string
  author: string
  role?: string
  company?: string
  avatar?: string
  rating?: number
}

interface TestimonialSectionProps {
  badge?: string
  title?: string
  testimonials: Testimonial[]
  variant?: "cards" | "minimal" | "large"
  dark?: boolean
  className?: string
}

function StarRating({ rating, dark }: { rating: number; dark?: boolean }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"
          style={{ color: i < rating ? (dark ? "#35BDC8" : "#0B6377") : (dark ? "#1A6872" : "#92DCE2") }}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

// Perceived luminance — light accents get dark initials for AAA contrast
function pickReadableText(hex: string): string {
  const h = hex.replace("#", "")
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 0.299 + g * 0.587 + b * 0.114) > 140 ? "#090E17" : "#F2F2F2"
}

function Avatar({ avatar, author, dark, index = 0 }: { avatar?: string; author: string; dark?: boolean; index?: number }) {
  const initials = author.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase()
  const bg = dark ? "#1A6872" : AVATAR_PALETTE[index % AVATAR_PALETTE.length].bg
  const text = dark ? "#DEF7F9" : pickReadableText(bg)

  if (avatar?.startsWith("http")) {
    return <img src={avatar} alt={author} className="h-10 w-10 rounded-full object-cover" />
  }

  return (
    <div
      className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold"
      style={{ background: bg, color: text }}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}

function TestimonialSection({ badge, title, testimonials, variant = "cards", dark = false, className }: TestimonialSectionProps) {
  const titleId = React.useId()
  return (
    <section
      className={cn("w-full px-6 py-20 md:py-28", dark ? "bg-[#090E17]" : "bg-[#F2F2F2]", className)}
      aria-labelledby={title ? titleId : undefined}
    >
      <div className="mx-auto max-w-6xl">
        {(badge || title) && (
          <div className="mb-12 flex flex-col items-center text-center gap-4">
            {badge && (
              <Badge variant="outline" className={cn("text-xs tracking-widest uppercase px-3 font-medium",
                dark ? "border-[#1A6872] text-[#92DCE2] bg-[#0B363C]" : "border-[#0B6377] text-[#0B6377] bg-white"
              )}>
                {badge}
              </Badge>
            )}
            {title && (
              <h2
                id={titleId}
                className={cn("text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight", dark ? "text-[#F2F2F2]" : "text-[#090E17]")}
                style={{ fontFamily: "var(--heading)" }}
              >
                {title}
              </h2>
            )}
          </div>
        )}

        {variant === "cards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <div key={index} className={cn(
                "relative flex flex-col gap-4 rounded-2xl border p-6 overflow-hidden",
                dark ? "border-[#1A6872] bg-[#0B363C]" : "border-[#92DCE2]/60 bg-white hover:shadow-md transition-shadow"
              )}>
                {t.rating && <StarRating rating={t.rating} dark={dark} />}

                <blockquote className={cn("text-sm leading-relaxed relative z-10", dark ? "text-[#DEF7F9]" : "text-[#090E17]")}>
                  "{t.quote}"
                </blockquote>

                <div className="flex items-center gap-3 mt-auto pt-2">
                  <Avatar avatar={t.avatar} author={t.author} dark={dark} index={index} />
                  <cite className="flex flex-col not-italic">
                    <span className={cn("text-sm font-semibold", dark ? "text-[#F2F2F2]" : "text-[#090E17]")}>{t.author}</span>
                    {(t.role || t.company) && (
                      <span className={cn("text-xs", dark ? "text-[#92DCE2]" : "text-[#0B6377]")}>
                        {[t.role, t.company].filter(Boolean).join(", ")}
                      </span>
                    )}
                  </cite>
                </div>
              </div>
            ))}
          </div>
        )}

        {variant === "minimal" && (
          <div className={cn("flex flex-col divide-y", dark ? "divide-[#1A6872]" : "divide-[#92DCE2]/60")}>
            {testimonials.map((t, index) => (
              <div key={index} className="py-8 flex flex-col md:flex-row gap-6">
                <div className="md:w-48 shrink-0 flex flex-col gap-2">
                  <div className="flex items-center gap-2.5">
                    <Avatar avatar={t.avatar} author={t.author} dark={dark} index={index} />
                    <cite className="not-italic">
                      <p className={cn("text-sm font-semibold", dark ? "text-[#F2F2F2]" : "text-[#090E17]")}>{t.author}</p>
                      {(t.role || t.company) && (
                        <p className={cn("text-xs", dark ? "text-[#92DCE2]" : "text-[#0B6377]")}>
                          {[t.role, t.company].filter(Boolean).join(", ")}
                        </p>
                      )}
                    </cite>
                  </div>
                  {t.rating && <StarRating rating={t.rating} dark={dark} />}
                </div>
                <blockquote className={cn("text-base leading-relaxed", dark ? "text-[#DEF7F9]" : "text-[#090E17]")}>
                  "{t.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        )}

        {variant === "large" && testimonials[0] && (
          <div className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
            {testimonials[0].rating && (
              <div className="flex justify-center"><StarRating rating={testimonials[0].rating} dark={dark} /></div>
            )}
            <blockquote
              className={cn("text-2xl md:text-3xl lg:text-4xl font-normal leading-snug", dark ? "text-[#F2F2F2]" : "text-[#090E17]")}
              style={{ fontFamily: "var(--heading)" }}
            >
              "{testimonials[0].quote}"
            </blockquote>
            <div className="flex flex-col items-center gap-3">
              <Avatar avatar={testimonials[0].avatar} author={testimonials[0].author} dark={dark} index={0} />
              <cite className="flex flex-col items-center not-italic">
                <span className={cn("text-sm font-semibold", dark ? "text-[#F2F2F2]" : "text-[#090E17]")}>{testimonials[0].author}</span>
                {(testimonials[0].role || testimonials[0].company) && (
                  <span className={cn("text-xs", dark ? "text-[#92DCE2]" : "text-[#0B6377]")}>
                    {[testimonials[0].role, testimonials[0].company].filter(Boolean).join(", ")}
                  </span>
                )}
              </cite>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export { TestimonialSection }
export type { TestimonialSectionProps, Testimonial }
