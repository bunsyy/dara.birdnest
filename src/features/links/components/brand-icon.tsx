import { ICONS } from "@/features/links/icons"
import { cn } from "@/lib/utils"

export function BrandIcon({ slug, className }: { slug?: string; className?: string }) {
  if (!slug || !Object.hasOwn(ICONS, slug)) return null
  const { stroke, path } = ICONS[slug]
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(
        "size-5",
        stroke
          ? "fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
          : "fill-current",
        className,
      )}
    >
      <path d={path} />
    </svg>
  )
}
