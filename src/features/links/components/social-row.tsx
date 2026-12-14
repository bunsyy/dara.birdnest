import type { CSSProperties } from "react"

import { Button } from "@/components/ui/button"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { ICONS } from "@/features/links/icons"
import { linkProps, type VisibleSocial } from "@/features/links/links"

export function SocialRow({ socials, style }: { socials: VisibleSocial[]; style: CSSProperties }) {
  if (socials.length === 0) return null

  return (
    <ul className="socials mt-6 flex flex-wrap justify-center gap-x-1" style={style}>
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
  )
}
