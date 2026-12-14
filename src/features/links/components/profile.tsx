import { useEffect, type CSSProperties } from "react"

import { Button } from "@/components/ui/button"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { tr, type Lang } from "@/features/links/i18n"
import { ICONS } from "@/features/links/icons"
import { linkProps, safe, type Data } from "@/features/links/links"
import { cn } from "@/lib/utils"

// Delay step for the entrance animation in index.css.
const step = (i: number) => ({ "--i": Math.min(i, 6) }) as CSSProperties

export function Profile({ data, lang }: { data: Data; lang: Lang }) {
  const name = tr(data.name, lang) || "Links"
  const bio = tr(data.bio, lang)

  useEffect(() => {
    document.title = name
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (meta && bio) meta.content = bio
  }, [name, bio])

  const links = (data.links || []).flatMap((l) => {
    const url = safe(l.url)
    const title = tr(l.title, lang)
    return url && title ? [{ ...l, url, title, note: tr(l.note, lang) }] : []
  })
  const socials = (data.socials || []).flatMap((s) => {
    const url = safe(s.url)
    const label = tr(s.label, lang)
    return url && label ? [{ ...s, url, label }] : []
  })

  return (
    <>
      {data.avatar && (
        <img className="avatar mx-auto mb-5 block h-auto w-24" src={data.avatar} alt={name} />
      )}
      <h1 className="mb-2 font-display text-[clamp(22px,6vw,26px)] leading-tight font-bold tracking-[-0.02em] wrap-anywhere hyphens-auto text-heading">
        {name}
      </h1>
      {bio && (
        <p
          className="lead mx-auto mb-6 max-w-[40ch] text-sm whitespace-pre-line text-muted-foreground"
          style={step(0)}
        >
          {bio}
        </p>
      )}
      <ul className="links grid gap-2.5">
        {links.map((l, i) => (
          <li key={i} style={step(i + 1)}>
            <Button
              asChild
              variant={l.primary ? "default" : "secondary"}
              className={cn(
                "h-auto min-h-12 w-full gap-3 rounded-xl border px-4 py-2.5 text-[15px] whitespace-normal has-[>svg]:px-4",
                "hover:-translate-y-0.5 hover:shadow-lift active:translate-y-px active:scale-[0.985] active:shadow-none",
                l.primary
                  ? "justify-center border-primary text-center font-semibold hover:border-primary-hover hover:bg-primary-hover"
                  : "justify-start border-card-border bg-card text-left hover:border-border-strong hover:bg-card-hover",
              )}
            >
              <a {...linkProps(l.url)}>
                <BrandIcon slug={l.icon} />
                {/* The primary row reads as one line: "Call to order · number". */}
                <span
                  className={cn(
                    l.primary && "flex flex-wrap items-center justify-center gap-x-1.5",
                  )}
                >
                  <span className="t block leading-snug">{l.title}</span>
                  {l.note && l.primary && <span aria-hidden="true">·</span>}
                  {l.note && (
                    <span
                      className={cn(
                        "n block leading-snug",
                        !l.primary && "text-sm font-normal text-muted-foreground",
                      )}
                    >
                      {l.note}
                    </span>
                  )}
                </span>
              </a>
            </Button>
          </li>
        ))}
      </ul>
      {socials.length > 0 && (
        <ul
          className="socials mt-6 flex flex-wrap justify-center gap-x-1"
          style={step(links.length + 1)}
        >
          {socials.map((s, i) => {
            const icon = !!s.icon && Object.hasOwn(ICONS, s.icon)
            return (
              <li key={i}>
                <Button
                  asChild
                  variant="link"
                  className="h-auto min-h-11 min-w-11 px-0 text-sm text-heading has-[>svg]:px-0"
                >
                  {/* An icon stands alone, so the label moves to the accessible name. */}
                  <a
                    {...linkProps(s.url)}
                    aria-label={icon ? s.label : undefined}
                    title={icon ? s.label : undefined}
                  >
                    {icon ? <BrandIcon slug={s.icon} /> : s.label}
                  </a>
                </Button>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
