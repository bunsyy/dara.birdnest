import { LanguageSwitcher } from "@/features/links/components/language-switcher"
import { ThemeToggle } from "@/features/links/components/theme-toggle"
import type { Lang } from "@/features/links/i18n"

export function TopBar({
  lang,
  onLang,
  logo,
}: {
  lang: Lang
  onLang: (l: Lang) => void
  logo?: string
}) {
  return (
    // Wider screens get a full-width header: logo on the left, controls on the right.
    <header className="mx-auto mb-10 flex w-full max-w-95 items-center justify-between gap-3 sm:-mx-6 sm:-mt-8 sm:mb-14 sm:w-[calc(100%+3rem)] sm:max-w-none sm:justify-end sm:border-b sm:px-6 sm:py-2">
      {logo && <img className="mr-auto hidden h-10 w-auto sm:block" src={logo} alt="" />}
      <LanguageSwitcher lang={lang} onLang={onLang} />
      <ThemeToggle lang={lang} />
    </header>
  )
}
