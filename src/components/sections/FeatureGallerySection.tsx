import * as React from "react"
import { cn } from "@/lib/utils"

interface GalleryItem {
  src?: string
  alt?: string
  label: string
}

interface FeatureGallerySectionProps {
  title: string
  subtitle?: string
  items: GalleryItem[]
  columns?: number
  variant?: "light" | "dark"
  className?: string
}

/** Maps a column count to the appropriate Tailwind responsive grid class. */
function gridColsClass(columns: number): string {
  const map: Record<number, string> = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  }
  const clamped = Math.min(Math.max(columns, 2), 6)
  return map[clamped] ?? map[5]
}

function GalleryItemPlaceholder({ dark }: { dark: boolean }) {
  return (
    <div
      className={cn(
        "absolute inset-0",
        dark
          ? "bg-gradient-to-b from-[#114F56] to-[#0B363C]"
          : "bg-gradient-to-b from-[#0B363C] to-[#090E17]"
      )}
      aria-hidden="true"
    />
  )
}

function FeatureGallerySection({
  title,
  subtitle,
  items,
  columns = 5,
  variant = "light",
  className,
}: FeatureGallerySectionProps) {
  const titleId = React.useId()
  const isDark = variant === "dark"
  const clampedCols = Math.min(Math.max(columns, 2), 6)

  return (
    <section
      className={cn(
        "w-full px-6 py-20 md:py-28",
        isDark ? "bg-[#090E17]" : "bg-[#F2F2F2]",
        className
      )}
      aria-labelledby={titleId}
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center text-center gap-3">
          <h2
            id={titleId}
            className={cn(
              "text-3xl md:text-4xl lg:text-5xl tracking-tight",
              isDark ? "text-[#F2F2F2]" : "text-[#090E17]"
            )}
            style={{ fontFamily: "var(--heading)" }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={cn(
                "text-base md:text-lg max-w-2xl leading-relaxed",
                isDark ? "text-[#92DCE2]" : "text-[#090E17]/70"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Gallery grid */}
        <div className={cn("grid gap-4 md:gap-5", gridColsClass(clampedCols))}>
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              {/* Portrait image container — aspect ratio ~9/16 */}
              <div className="relative w-full overflow-hidden rounded-2xl" style={{ aspectRatio: "9/16" }}>
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt ?? item.label}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <GalleryItemPlaceholder dark={isDark} />
                )}
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-center leading-snug",
                  isDark ? "text-[#92DCE2]" : "text-[#090E17]"
                )}
                style={{ fontSize: "14px" }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { FeatureGallerySection }
export type { FeatureGallerySectionProps, GalleryItem }
