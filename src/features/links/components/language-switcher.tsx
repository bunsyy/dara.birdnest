import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { BrandIcon } from "@/features/links/components/brand-icon"
import { Flag } from "@/features/links/components/flag"
import { LANGS, UI, isLang, type Lang } from "@/features/links/i18n"

// A dropdown, so a fourth language costs no room in the top bar. Both the button and the rows
// are 44px high for thumbs. Each language is written in itself and tagged with `lang`, so the
// right font is used for it whatever the page language is.
export function LanguageSwitcher({ lang, onLang }: { lang: Lang; onLang: (l: Lang) => void }) {
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]

  return (
    // Not modal: a modal menu locks page scroll, and the lock overrides the body padding, which
    // made the whole page jump up and sideways while the menu was open.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-11 gap-2 rounded-lg px-3 text-base has-[>svg]:px-3"
          aria-label={UI[lang].language}
        >
          <Flag lang={current.code} />
          <span lang={current.tag}>{current.name}</span>
          <BrandIcon slug="chevron-down" className="size-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuRadioGroup
          value={lang}
          onValueChange={(v) => isLang(v) && onLang(v)}
          aria-label={UI[lang].language}
        >
          {LANGS.map((l) => (
            <DropdownMenuRadioItem key={l.code} value={l.code} lang={l.tag} className="text-base">
              <Flag lang={l.code} />
              {l.name}
              <BrandIcon
                slug="check"
                className="ml-auto size-4 opacity-0 group-data-[state=checked]:opacity-100"
              />
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
