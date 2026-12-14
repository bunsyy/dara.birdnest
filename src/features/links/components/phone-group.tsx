import { BrandIcon } from "@/features/links/components/brand-icon"
import { linkProps, type VisibleLink } from "@/features/links/links"

// Phone numbers as halves of one block: carrier on top, the number large underneath.
export function PhoneGroup({ links }: { links: VisibleLink[] }) {
  return (
    // The 1px gaps let the pale background through as divider lines.
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-primary-foreground/25">
      {links.map(({ url, title, note, icon }, i) => (
        <a
          key={i}
          {...linkProps(url)}
          // An odd last number takes the whole row. The outline is inset so it isn't clipped.
          className="flex min-h-16 flex-col items-center justify-center bg-primary px-1 py-2.5 text-primary-foreground -outline-offset-4 last:odd:col-span-2 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-primary-foreground"
        >
          <span className="flex items-center gap-1.5 text-primary-label">
            <BrandIcon slug={icon} className="size-3.5" />
            <span className="t text-sm leading-snug">{title}</span>
          </span>
          {note && <span className="n text-lg leading-snug font-semibold">{note}</span>}
        </a>
      ))}
    </div>
  )
}
