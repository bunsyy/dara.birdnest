import { createFileRoute } from "@tanstack/react-router"

import { ErrorBoundary } from "@/features/links/components/error-boundary"
import { Profile } from "@/features/links/components/profile"
import { TopBar } from "@/features/links/components/top-bar"
import { UI, tr } from "@/features/links/i18n"
import { useLanguage } from "@/features/links/use-language"
import { useLinksData } from "@/features/links/use-links-data"

export const Route = createFileRoute("/")({ component: LinkPage })

function LinkPage() {
  const { data, failed } = useLinksData()
  const { lang, choose } = useLanguage(data?.defaultLang)

  const error = <p className="rounded-xl border border-border-strong p-6">{UI[lang].error}</p>

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-10 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        href="#top"
      >
        {UI[lang].skip}
      </a>
      {/* A column that fills the screen: the footer is pushed to the bottom on a short page. */}
      <div className="flex flex-1 flex-col">
        <TopBar
          lang={lang}
          logo={typeof data?.avatar === "string" ? data.avatar : undefined}
          onLang={choose}
        />
        <main id="top" className="enter mx-auto w-full max-w-95 flex-1 text-center">
          {failed && !data ? (
            error
          ) : (
            <ErrorBoundary fallback={error}>
              {data && <Profile data={data} lang={lang} />}
            </ErrorBoundary>
          )}
        </main>
        {/* Small print: one line, wrapping only on a narrow screen. */}
        <footer className="mt-8 flex flex-wrap justify-center gap-x-3 text-center text-xs text-muted-foreground">
          {/* The year is read in the browser, so it can differ from the prerendered one. */}
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {tr(data?.name, lang)}
          </span>
          <span>{UI[lang].rights}</span>
          <span>{__APP_VERSION__}</span>
        </footer>
      </div>
    </>
  )
}
