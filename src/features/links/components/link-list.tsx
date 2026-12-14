import { Fragment } from "react"

import { step } from "@/features/links/animation"
import { LinkCard } from "@/features/links/components/link-card"
import { PhoneGroup } from "@/features/links/components/phone-group"
import type { Lang } from "@/features/links/i18n"
import { groupLinks, type VisibleLink } from "@/features/links/links"

export function LinkList({ lang, links }: { lang: Lang; links: VisibleLink[] }) {
  return (
    <ul className="links grid gap-2">
      {groupLinks(links).map(({ phone, links: group }, i) => {
        const l = group[0]
        return (
          <Fragment key={i}>
            {l.heading && (
              <li style={step(i + 1)}>
                <h2 className="text-sm text-muted-foreground">{l.heading}</h2>
              </li>
            )}
            <li style={step(i + 1)}>
              {phone ? <PhoneGroup lang={lang} links={group} /> : <LinkCard link={l} />}
            </li>
          </Fragment>
        )
      })}
    </ul>
  )
}
