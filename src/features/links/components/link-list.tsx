import { Fragment } from "react"

import { step } from "@/features/links/animation"
import { LinkCard } from "@/features/links/components/link-card"
import type { VisibleLink } from "@/features/links/links"

export function LinkList({ links }: { links: VisibleLink[] }) {
  return (
    <ul className="links grid gap-2">
      {links.map((l, i) => (
        <Fragment key={i}>
          {l.heading && (
            <li style={step(i + 1)}>
              <h2 className="text-sm text-muted-foreground">{l.heading}</h2>
            </li>
          )}
          <li style={step(i + 1)}>
            <LinkCard link={l} />
          </li>
        </Fragment>
      ))}
    </ul>
  )
}
