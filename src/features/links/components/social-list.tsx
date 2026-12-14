import type { CSSProperties, ReactNode } from "react"

import { LinkCard } from "@/features/links/components/link-card"
import type { VisibleSocial } from "@/features/links/links"

// Each account is a card like the ones in the link list: icon, the platform, under it the
// account name (`note`), and an arrow at the right edge. `children` is one more card at the end,
// such as the shop location, so it shares the list's spacing and entrance.
export function SocialList({
  socials,
  style,
  children,
}: {
  socials: VisibleSocial[]
  style: CSSProperties
  children?: ReactNode
}) {
  if (socials.length === 0 && !children) return null

  return (
    <ul className="socials mt-6 grid gap-2" style={style}>
      {socials.map((s, i) => (
        <li key={i}>
          <LinkCard link={{ url: s.url, title: s.title, note: s.note, icon: s.icon }} chevron />
        </li>
      ))}
      {children && <li>{children}</li>}
    </ul>
  )
}
