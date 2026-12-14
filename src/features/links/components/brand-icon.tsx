import { ICONS } from "@/features/links/icons"

export function BrandIcon({ slug }: { slug?: string }) {
  if (!slug || !Object.hasOwn(ICONS, slug)) return null
  // Black logos (mono) follow the text colour so they show on dark.
  const { color, mono, path } = ICONS[slug]
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={mono ? "size-6 text-foreground" : "size-6"}
    >
      <path d={path} fill={mono ? "currentColor" : color} />
    </svg>
  )
}
