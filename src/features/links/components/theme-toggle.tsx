import { Button } from "@/components/ui/button"

import { UI, type Lang } from "@/features/links/i18n"
import { useTheme } from "@/hooks/use-theme"

export function ThemeToggle({ lang }: { lang: Lang }) {
  const { dark, toggle } = useTheme()
  const label = dark ? UI[lang].toLight : UI[lang].toDark

  return (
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
  )
}
