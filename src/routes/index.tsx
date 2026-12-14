import { useEffect, useState } from "react"

import { createFileRoute } from "@tanstack/react-router"

import { ErrorBoundary } from "@/features/links/components/error-boundary"
import { Profile } from "@/features/links/components/profile"
import { TopBar } from "@/features/links/components/top-bar"
import { UI, isLang, type Lang } from "@/features/links/i18n"
import type { Data } from "@/features/links/links"
import { get, put } from "@/lib/storage"

// ?lang=km in the link wins, then the saved choice.
function explicitLang(): Lang | null {
  const q = new URLSearchParams(location.search).get("lang")
  if (isLang(q)) return q
  const saved = get("lang")
  return isLang(saved) ? saved : null
}

const khmerBrowser = () => /^km/i.test(navigator.language || "")

export const Route = createFileRoute("/")({ component: LinkPage })

function LinkPage() {
  // The prerendered HTML is Khmer; the visitor's language is applied after it loads.
  const [lang, setLang] = useState<Lang>("km")
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    setLang(explicitLang() || (khmerBrowser() ? "km" : "en"))
    fetch(`${import.meta.env.BASE_URL}links.json`, { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then((d: Data) => {
        if (!explicitLang() && !khmerBrowser() && isLang(d.defaultLang)) setLang(d.defaultLang)
        setData(d)
      })
      .catch(() => setFailed(true))
  }, [])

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
          onLang={(l) => {
            put("lang", l)
            setLang(l)
          }}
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
