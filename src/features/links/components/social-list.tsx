import type { CSSProperties } from "react"

import { LinkCard } from "@/features/links/components/link-card"
import type { VisibleSocial } from "@/features/links/links"

// Each account is a card like the ones in the link list: icon, the platform, under it the
// account name (`note`), and an arrow at the right edge.
export function SocialList({ socials, style }: { socials: VisibleSocial[]; style: CSSProperties }) {
  if (socials.length === 0) return null

  return (
    <ul className="socials mt-6 grid gap-2.5" style={style}>
      {socials.map((s, i) => (
        <li key={i}>
          <LinkCard link={{ url: s.url, title: s.title, note: s.note, icon: s.icon }} chevron />
        </li>
      ))}
    </ul>
  )
}
