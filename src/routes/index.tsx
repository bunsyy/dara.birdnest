import { createFileRoute } from "@tanstack/react-router"

import { ErrorBoundary } from "@/features/links/components/error-boundary"
import { Profile } from "@/features/links/components/profile"
import { TopBar } from "@/features/links/components/top-bar"
import { UI } from "@/features/links/i18n"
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
      <div>
        <TopBar
          lang={lang}
          logo={typeof data?.avatar === "string" ? data.avatar : undefined}
          onLang={choose}
        />
        <main id="top" className="enter mx-auto max-w-95 text-center">
          {failed ? (
            error
          ) : (
            <ErrorBoundary fallback={error}>
              {data && <Profile data={data} lang={lang} />}
            </ErrorBoundary>
          )}
        </main>
        <footer className="mt-8 text-center text-sm text-muted-foreground">
          {__APP_VERSION__}
        </footer>
      </div>
    </>
  )
}
