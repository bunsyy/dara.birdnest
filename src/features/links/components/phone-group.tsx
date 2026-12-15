import { useState } from "react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { UI, type Lang } from "@/features/links/i18n"
import { linkProps, type VisibleLink } from "@/features/links/links"
import { cn } from "@/lib/utils"

// One teal card for all the ways to order. The first row is the main number and dials on a tap.
// Under it a full-width bar, "More numbers" with a count, opens the rest (another carrier,
// Telegram). Rows come from links.json in file order, so adding a row there updates the count
// without a code change. A number that is also on Telegram (`telegram` in links.json) gets a round
// Telegram button at the end of its row, in the same place on every row. A row that isn't
// `primary` stays in the card but wears the card colours, like a secondary link.
// Each part paints its own background, not the card: teal under a gold row would show through the
// smoothed edge of the rounded corners.
export function PhoneGroup({ lang, links }: { lang: Lang; links: VisibleLink[] }) {
  const [open, setOpen] = useState(false)
  const [main, ...more] = links

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="overflow-hidden rounded-2xl text-primary-foreground"
    >
      <NumberRow lang={lang} link={main} main />
      {more.length > 0 && (
        // The bar's tint is see-through, so the wrapper puts teal behind it.
        <div className="bg-primary">
          <CollapsibleTrigger asChild>
            {/* The visible words are inside the label, so the spoken name matches what is shown. */}
            <button
              type="button"
              aria-label={UI[lang].moreNumbers}
              className="flex min-h-11 w-full items-center justify-center gap-2 border-t border-primary-foreground/20 bg-primary-foreground/10 px-4 text-sm text-primary-label -outline-offset-4 outline-none hover:bg-primary-foreground/15 focus-visible:outline-2 focus-visible:outline-primary-foreground active:bg-primary-foreground/20"
            >
              <span className="t">{UI[lang].otherNumbers}</span>
              <span className="n rounded-full bg-primary-foreground/20 px-2 text-xs leading-5 font-semibold text-primary-foreground">
                {more.length}
              </span>
              <BrandIcon
                slug="chevron-down"
                className={cn(
                  "size-4 shrink-0 transition-transform duration-300 motion-reduce:transition-none",
                  open && "rotate-180",
                )}
              />
            </button>
          </CollapsibleTrigger>
        </div>
      )}
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
        {more.map((link, i) => (
          <NumberRow key={i} lang={lang} link={link} divider />
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

// Two separate targets: the wide one calls (or opens whatever the row links to), the round one
// opens Telegram. The round button is 44 px, the smallest tap target the page allows.
function NumberRow({
  lang,
  link,
  main,
  divider,
}: {
  lang: Lang
  link: VisibleLink
  main?: boolean
  divider?: boolean
}) {
  const telegram = telegramOf(link)
  // The main number is always teal; any other row that isn't primary is quiet.
  const quiet = !main && !link.primary
  return (
    // The teal dividers use the text colour at low opacity, so they show on both the teal and the
    // gold.
    <div
      className={cn(
        "flex items-center",
        quiet ? "bg-card text-card-foreground" : "bg-primary",
        divider &&
          (quiet ? "border-t border-card-border" : "border-t border-primary-foreground/20"),
      )}
    >
      <a
        {...linkProps(link.url)}
        className={cn(
          "flex min-h-16 min-w-0 flex-1 items-center px-4 py-3.5 -outline-offset-4 outline-none focus-visible:outline-2",
          quiet
            ? "text-card-foreground hover:bg-card-hover focus-visible:outline-foreground active:bg-card-hover"
            : "text-primary-foreground hover:bg-primary-foreground/10 focus-visible:outline-primary-foreground active:bg-primary-foreground/15",
        )}
      >
        <Label icon={link.icon} title={link.title} note={link.note} large={main} quiet={quiet} />
      </a>
      {telegram && (
        <a
          {...linkProps(telegram)}
          aria-label={UI[lang].telegram}
          className={cn(
            "mr-3 ml-1 flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2",
            quiet
              ? "bg-foreground/10 text-card-foreground hover:bg-foreground/15 focus-visible:outline-foreground active:bg-foreground/20"
              : "bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 focus-visible:outline-primary-foreground active:bg-primary-foreground/30",
          )}
        >
          <BrandIcon slug="telegram" />
        </a>
      )}
    </div>
  )
}

// A row that already opens Telegram needs no second button for the same chat.
function telegramOf({ url, telegram }: VisibleLink) {
  return telegram && !/^https:\/\/t\.me\//i.test(url) ? telegram : undefined
}

// Every row reads the same way: icon and carrier on one line, the number under them, both
// starting at the card's left padding, so the rows line up down the card. The main number is set
// a size larger.
function Label({
  icon,
  title,
  note,
  large,
  quiet,
}: {
  icon?: string
  title: string
  note: string
  large?: boolean
  quiet?: boolean
}) {
  return (
    <span className="min-w-0">
      <span
        className={cn(
          "flex items-center gap-1.5",
          quiet ? "text-muted-foreground" : "text-primary-label",
        )}
      >
        <BrandIcon slug={icon} className="size-3.5 shrink-0" />
        <span className="t text-sm leading-snug">{title}</span>
      </span>
      {note && (
        <span className={cn("n block leading-snug font-semibold", large ? "text-xl" : "text-lg")}>
          {note}
        </span>
      )}
    </span>
  )
}
