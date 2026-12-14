import { useEffect, type CSSProperties } from "react"

import { Button } from "@/components/ui/button"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { tr, type Lang } from "@/features/links/i18n"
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
        <img className="avatar mx-auto mb-6 block h-auto w-48" src={data.avatar} alt={name} />
      )}
      <h1 className="mb-4 font-display text-[clamp(28px,8vw,40px)] leading-[1.05] font-normal tracking-[-0.035em] wrap-anywhere hyphens-auto text-heading">
        {name}
      </h1>
      {bio && (
        <p
          className="lead mx-auto mb-8 max-w-[40ch] text-lg whitespace-pre-line sm:mb-12"
          style={step(0)}
        >
          {bio}
        </p>
      )}
      <ul className="links grid gap-3 sm:gap-6">
        {links.map((l, i) => (
          <li key={i} style={step(i + 1)}>
            <Button
              asChild
              variant={l.primary ? "default" : "secondary"}
              className={cn(
                "h-auto min-h-16 w-full justify-center gap-4 rounded-xl border px-6 py-3 text-center text-base whitespace-normal has-[>svg]:px-6",
                "hover:-translate-y-0.5 hover:shadow-lift active:translate-y-px active:scale-[0.985] active:shadow-none",
                l.primary
                  ? "border-primary hover:border-primary-hover hover:bg-primary-hover"
                  : "hover:border-border-strong hover:bg-secondary",
              )}
            >
              <a {...linkProps(l.url)}>
                <BrandIcon slug={l.icon} />
                <span>
                  <span className="t block leading-snug">{l.title}</span>
                  {l.note && (
                    <span
                      className={cn(
                        "n block text-sm leading-snug font-normal",
                        l.primary ? "text-primary-note" : "text-muted-foreground",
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
          className="socials mt-12 flex flex-wrap justify-center gap-x-6"
          style={step(links.length + 1)}
        >
          {socials.map((s, i) => (
            <li key={i}>
              <Button
                asChild
                variant="link"
                className="h-auto min-h-11 px-0 text-base text-foreground has-[>svg]:px-0"
              >
                <a {...linkProps(s.url)}>
                  <BrandIcon slug={s.icon} />
                  {s.label}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
