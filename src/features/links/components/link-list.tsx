import { step } from "@/features/links/animation"
import { LinkCard } from "@/features/links/components/link-card"
import type { VisibleLink } from "@/features/links/links"

export function LinkList({ links }: { links: VisibleLink[] }) {
  return (
    <ul className="links grid gap-2.5">
      {links.map((l, i) => (
        <li key={i} style={step(i + 1)}>
          <LinkCard link={l} />
        </li>
      ))}
    </ul>
  )
}
