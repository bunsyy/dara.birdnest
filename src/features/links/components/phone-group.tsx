import { useState } from "react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { UI, type Lang } from "@/features/links/i18n"
import { linkProps, type VisibleLink } from "@/features/links/links"
import { cn } from "@/lib/utils"

// One teal card for all the ways to order. The first row is the main number and dials on a tap;
// the rest (another carrier, Telegram) fold under a small "+N" button. Rows come from links.json
// in file order, so adding a row there updates the "+N" without a code change.
export function PhoneGroup({ lang, links }: { lang: Lang; links: VisibleLink[] }) {
  const [open, setOpen] = useState(false)
  const [main, ...more] = links

  // The dividers use the text colour at low opacity, so they show on both the teal and the gold.
  const row =
    "flex min-h-16 items-center px-4 py-3.5 text-primary-foreground outline-none -outline-offset-4 hover:bg-primary-foreground/10 active:bg-primary-foreground/15 focus-visible:outline-2 focus-visible:outline-primary-foreground"

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="overflow-hidden rounded-2xl bg-primary text-primary-foreground"
    >
      <div className="flex items-stretch">
        {/* Two separate targets: the left one calls, the right one only opens the list. */}
        <a {...linkProps(main.url)} className={cn(row, "min-w-0 flex-1")}>
          <Label icon={main.icon} title={main.title} note={main.note} />
        </a>
        {more.length > 0 && (
          <CollapsibleTrigger asChild>
            <button
              type="button"
              aria-label={UI[lang].moreNumbers}
              className="flex min-w-[4.5rem] shrink-0 items-center justify-center gap-1.5 border-l border-primary-foreground/25 px-4 text-primary-foreground -outline-offset-4 outline-none hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-primary-foreground active:bg-primary-foreground/15"
            >
              {/* The count is hidden while open: only the upward chevron is left. */}
              {!open && <span className="n text-sm font-semibold">+{more.length}</span>}
              <BrandIcon
                slug="chevron-down"
                className={cn(
                  "size-4 shrink-0 transition-transform duration-300 motion-reduce:transition-none",
                  open && "rotate-180",
                )}
              />
            </button>
          </CollapsibleTrigger>
        )}
      </div>
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
        {more.map(({ url, title, note, icon }, i) => (
          <a
            key={i}
            {...linkProps(url)}
            className={cn(row, "border-t border-primary-foreground/20")}
          >
            <Label icon={icon} title={title} note={note} />
          </a>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

// Every row reads the same way: icon and carrier on one line, the number under them, both
// starting at the card's left padding, so the rows line up down the card.
function Label({ icon, title, note }: { icon?: string; title: string; note: string }) {
  return (
    <span className="min-w-0">
      <span className="flex items-center gap-1.5 text-primary-label">
        <BrandIcon slug={icon} className="size-3.5 shrink-0" />
        <span className="t text-sm leading-snug">{title}</span>
      </span>
      {note && <span className="n block text-lg leading-snug font-semibold">{note}</span>}
    </span>
  )
}
