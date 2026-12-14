import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { UI, isLang, type Lang } from "@/features/links/i18n"

// Looks compact, but stays 44px high for thumbs.
const item =
  "h-11 min-w-11 rounded-md border-0 px-3 hover:bg-transparent hover:text-foreground data-[spacing=0]:rounded-md data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-xs dark:data-[state=on]:bg-primary dark:data-[state=on]:text-primary-foreground"

export function LanguageSwitcher({ lang, onLang }: { lang: Lang; onLang: (l: Lang) => void }) {
  return (
    <ToggleGroup
      type="single"
      className="rounded-lg border bg-muted p-0.5"
      value={lang}
      // Radix sends "" when the active item is clicked again; ignore it.
      onValueChange={(v) => isLang(v) && onLang(v)}
      aria-label={UI[lang].language}
    >
      <ToggleGroupItem value="en" lang="en" className={item}>
        EN
      </ToggleGroupItem>
      <ToggleGroupItem value="km" lang="km" className={item}>
        ខ្មែរ
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
