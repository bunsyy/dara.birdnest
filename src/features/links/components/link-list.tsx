import { Fragment } from "react"

import { step } from "@/features/links/animation"
import { LinkCard } from "@/features/links/components/link-card"
import { PhoneGroup } from "@/features/links/components/phone-group"
import type { Lang } from "@/features/links/i18n"
import { blockLinks, type VisibleLinkGroup } from "@/features/links/links"

export function LinkList({ lang, groups }: { lang: Lang; groups: VisibleLinkGroup[] }) {
  // One flat list of blocks, so the entrance animation steps down the page across groups. A
  // group's heading rides on its first block.
  const blocks = groups.flatMap(({ heading, links }) =>
    blockLinks(links).map((block, n) => ({ ...block, heading: n === 0 ? heading : undefined })),
  )
  return (
    <ul className="links grid gap-2">
      {blocks.map(({ phone, links: group, heading }, i) => {
        const l = group[0]
        return (
          <Fragment key={i}>
            {heading && (
              <li style={step(i + 1)}>
                <h2 className="text-sm text-muted-foreground">{heading}</h2>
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
