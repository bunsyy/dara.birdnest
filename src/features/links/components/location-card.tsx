import { useEffect, useId, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { UI, type Lang } from "@/features/links/i18n"
import { linkProps } from "@/features/links/links"
import { mapEmbedUrl, type Place } from "@/features/links/location"
import { cn } from "@/lib/utils"

// An accordion card that looks like the social cards. Closed, it is one row: pin, title and
// address, chevron. Opened, a map and a Directions button slide out inside the same card.
export function LocationCard({ lang, place }: { lang: Lang; place: Place }) {
  const [open, setOpen] = useState(false)
  // The map is requested the first time the card opens, then stays mounted so that closing and
  // reopening does not reload it. Until then the page makes no request to Google Maps.
  const [mapRequested, setMapRequested] = useState(false)
  const card = useRef<HTMLDivElement>(null)
  const id = useId()
  const t = UI[lang]

  // The card is last on the page, so on a phone the map opens below the screen. Scroll once the
  // panel has finished growing (300 ms, as in its classes below), when the full height is known.
  useEffect(() => {
    if (!open) return
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    const timer = setTimeout(
      () => card.current?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" }),
      still ? 0 : 320,
    )
    // Closing the card before then cancels the scroll.
    return () => clearTimeout(timer)
  }, [open])

  const toggle = () => {
    if (!open) setMapRequested(true)
    setOpen(!open)
  }

  return (
    // The bottom scroll margin leaves room under the card, clear of the footer.
    <div
      ref={card}
      className="scroll-mb-16 overflow-hidden rounded-xl border border-card-border bg-card text-left text-card-foreground transition-colors hover:border-border-strong"
    >
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={toggle}
        className="flex min-h-12 w-full items-center gap-3 px-4 py-2.5 text-left text-base outline-none hover:bg-card-hover focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
      >
        <BrandIcon slug="location" />
        <span className="min-w-0 flex-1">
          <span className="t block leading-snug">{t.locationTitle}</span>
          {place.address && (
            <span className="n mt-1 block text-sm leading-snug text-muted-foreground">
              {place.address}
            </span>
          )}
        </span>
        <BrandIcon
          slug="chevron-down"
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-300 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      {/* A row that grows from 0fr to 1fr gives a smooth open and close without measuring the
          height. `inert` and `invisible` keep the closed map and button out of reach of the
          keyboard, screen readers and touch scrolling. */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-300 motion-reduce:transition-none",
          open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-3 px-4 pb-4">
            {mapRequested && (
              // The border sits on the wrapper so that the dark-mode filter does not recolour it.
              <div className="overflow-hidden rounded-lg border border-card-border">
                <iframe
                  title={t.locationTitle}
                  src={mapEmbedUrl(lang, place)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-44 w-full border-0 dark:contrast-[0.95] dark:hue-rotate-180 dark:invert-[0.9]"
                />
              </div>
            )}
            <Button
              asChild
              className="h-auto min-h-12 w-full gap-2 border border-primary px-4 py-2.5 text-base font-semibold whitespace-normal hover:border-primary-hover hover:bg-primary-hover"
            >
              <a {...linkProps(place.googleMapsUrl)}>
                <BrandIcon slug="navigation" />
                <span className="t leading-snug">{t.directions}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
