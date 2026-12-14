import { Button } from "@/components/ui/button"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { linkProps, type VisibleLink } from "@/features/links/links"
import { cn } from "@/lib/utils"

export function LinkCard({ link, chevron }: { link: VisibleLink; chevron?: boolean }) {
  const { url, title, note, icon, primary } = link
  return (
    <Button
      asChild
      variant={primary ? "default" : "secondary"}
      className={cn(
        "h-auto min-h-12 w-full gap-3 rounded-xl border px-4 py-2.5 text-[15px] whitespace-normal has-[>svg]:px-4",
        "hover:-translate-y-0.5 hover:shadow-lift active:translate-y-px active:scale-[0.985] active:shadow-none",
        primary
          ? "justify-center border-primary text-center font-semibold hover:border-primary-hover hover:bg-primary-hover"
          : "justify-start border-card-border bg-card text-left hover:border-border-strong hover:bg-card-hover",
      )}
    >
      <a {...linkProps(url)}>
        <BrandIcon slug={icon} />
        {/* The primary row reads as one line: "Call to order · number". */}
        <span className={cn(primary && "flex flex-wrap items-center justify-center gap-x-1.5")}>
          <span className="t block leading-snug">{title}</span>
          {note && primary && <span aria-hidden="true">·</span>}
          {note && (
            <span
              className={cn(
                "n block leading-snug",
                !primary && "mt-1 text-[13px] font-normal text-muted-foreground",
              )}
            >
              {note}
            </span>
          )}
        </span>
        {/* The arrow marks a row that opens another site. */}
        {chevron && <BrandIcon slug="chevron" className="ml-auto size-4 text-muted-foreground" />}
      </a>
    </Button>
  )
}
