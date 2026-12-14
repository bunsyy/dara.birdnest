import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { UI, isLang, type Lang } from "@/features/links/i18n"
import { useTheme } from "@/hooks/use-theme"

// Looks compact, but stays 44px high for thumbs.
const item =
  "h-11 min-w-11 rounded-md border-0 px-3 hover:bg-transparent hover:text-foreground data-[spacing=0]:rounded-md data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-xs dark:data-[state=on]:bg-primary dark:data-[state=on]:text-primary-foreground"

export function TopBar({
  lang,
  onLang,
  logo,
}: {
  lang: Lang
  onLang: (l: Lang) => void
  logo?: string
}) {
  const { dark, toggle } = useTheme()
  const label = dark ? UI[lang].toLight : UI[lang].toDark

  return (
    // Wider screens get a full-width header: logo on the left, controls on the right.
    <header className="mx-auto mb-10 flex max-w-95 items-center justify-between gap-3 sm:-mx-6 sm:-mt-8 sm:mb-14 sm:max-w-none sm:justify-end sm:border-b sm:px-6 sm:py-2">
      {logo && <img className="mr-auto hidden h-10 w-auto sm:block" src={logo} alt="" />}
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
      <Button
        variant="outline"
        size="icon"
        className="size-11 rounded-lg"
        onClick={toggle}
        aria-label={label}
        title={label}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-5 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          {dark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </>
          ) : (
            <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z" />
          )}
        </svg>
      </Button>
    </header>
  )
}
