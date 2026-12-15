import { useState } from "react"

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { CopyButton } from "@/features/links/components/copy-button"
import { UI, type Lang } from "@/features/links/i18n"
import { linkProps, type VisibleLink } from "@/features/links/links"
import { cn } from "@/lib/utils"

// One teal card for all the ways to order. The first row is the main number and dials on a tap;
// when there are others it carries a gold badge, so people try it first.
// Under it a full-width bar, "More numbers" with a count, opens the rest (another carrier,
// Telegram). Rows come from links.json in file order, so adding a row there updates the count
// without a code change. A number that is also on Telegram (`telegram` in links.json) gets a
// Telegram pill at the end of its row, in the same place on every row. A phone number also gets a
// copy button, before the pill. A row that isn't
// `primary` stays in the card on a slightly lighter teal, the same shade as the bar above it.
export function PhoneGroup({ lang, links }: { lang: Lang; links: VisibleLink[] }) {
  const [open, setOpen] = useState(false)
  const [main, ...more] = links

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="overflow-hidden rounded-2xl bg-primary text-primary-foreground"
    >
      <NumberRow lang={lang} link={main} main badge={more.length > 0} />
      {more.length > 0 && (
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
      )}
      <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down motion-reduce:animate-none">
        {more.map((link, i) => (
          <NumberRow key={i} lang={lang} link={link} divider />
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

// Separate targets: the wide one calls (or opens whatever the row links to), then copy, then the
// Telegram pill. Each is at least 44 px high, the smallest tap target the page allows. Under
// 375 px the pill is only the icon, or the words would push the number onto two lines.
function NumberRow({
  lang,
  link,
  main,
  badge,
  divider,
}: {
  lang: Lang
  link: VisibleLink
  main?: boolean
  badge?: boolean
  divider?: boolean
}) {
  const telegram = telegramOf(link)
  const number = numberOf(link)
  // The main number is never tinted; any other row that isn't primary is.
  const tinted = !main && !link.primary
  return (
    // The tint and dividers use the text colour at low opacity, so they work on the teal and, in
    // dark mode, the gold.
    <div
      className={cn(
        "flex items-center",
        tinted && "bg-primary-foreground/10",
        divider && "border-t border-primary-foreground/20",
      )}
    >
      <a
        {...linkProps(link.url)}
        className="flex min-h-16 min-w-0 flex-1 items-center py-3.5 pr-1 pl-4 text-primary-foreground -outline-offset-4 outline-none hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-primary-foreground active:bg-primary-foreground/15"
      >
        <Label
          icon={link.icon}
          title={link.title}
          note={link.note}
          large={main}
          badge={badge ? UI[lang].mainNumber : undefined}
        />
      </a>
      {number && (
        <CopyButton lang={lang} number={number} className={telegram ? "ml-1" : "mr-3 ml-1"} />
      )}
      {telegram && (
        <a
          {...linkProps(telegram)}
          aria-label={UI[lang].telegram}
          className="mr-3 ml-1 flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-primary-foreground/15 py-1.5 pr-3 pl-2.5 text-primary-foreground outline-none hover:bg-primary-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground active:bg-primary-foreground/30 max-[374px]:w-11 max-[374px]:justify-center max-[374px]:p-0"
        >
          <BrandIcon slug="telegram" />
          <span className="leading-tight max-[374px]:hidden">
            <span className="t block text-xs text-primary-label">{UI[lang].message}</span>
            <span className="block text-sm font-semibold">Telegram</span>
          </span>
        </a>
      )}
    </div>
  )
}

// Only a `tel:` row whose note is a number can be copied; other wording stays as it is.
function numberOf({ url, note }: VisibleLink) {
  return /^tel:/i.test(url) && /^\+?[\d\s-]+$/.test(note) ? note : undefined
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
  badge,
}: {
  icon?: string
  title: string
  note: string
  large?: boolean
  badge?: string
}) {
  return (
    <span className="min-w-0 text-left">
      <span className="flex flex-wrap items-center gap-1.5 text-primary-label">
        <BrandIcon slug={icon} className="size-3.5 shrink-0" />
        <span className="t text-sm leading-snug">{title}</span>
        {badge && (
          <span className="t rounded-full bg-primary-label px-2.5 text-xs leading-5 font-semibold text-primary">
            {badge}
          </span>
        )}
      </span>
      {note && (
        <span
          className={cn(
            "n block leading-snug font-semibold",
            large ? "text-xl" : "text-lg",
            // A phone number reads as one piece; other wording may still wrap.
            /^[+\d\s-]+$/.test(note) && "whitespace-nowrap",
          )}
        >
          {note}
        </span>
      )}
    </span>
  )
}
