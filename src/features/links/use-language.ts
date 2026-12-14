import { useEffect, useState } from "react"

import { isLang, langTag, type Lang } from "@/features/links/i18n"
import { get, put } from "@/lib/storage"

// ?lang=km (or en, zh) in the link wins, then the saved choice.
export function explicitLang(): Lang | null {
  const q = new URLSearchParams(location.search).get("lang")
  if (isLang(q)) return q
  const saved = get("lang")
  return isLang(saved) ? saved : null
}

// A phone set to Khmer or Chinese opens in it. English is not matched here: for those
// visitors defaultLang decides.
export function browserLang(language: string): Lang | null {
  const code = language.slice(0, 2).toLowerCase()
  return code === "km" || code === "zh" ? code : null
}

// A chosen language always wins, then the browser's, then defaultLang.
export function pickLang(explicit: Lang | null, browser: Lang | null, defaultLang?: string): Lang {
  if (explicit) return explicit
  if (browser) return browser
  return isLang(defaultLang) ? defaultLang : "en"
}

export function useLanguage(defaultLang?: string) {
  // The prerendered HTML is Khmer; the visitor's language is applied after it loads.
  const [lang, setLang] = useState<Lang>("km")

  useEffect(() => {
    document.documentElement.lang = langTag(lang)
  }, [lang])

  // Runs on load, and again when links.json arrives with its defaultLang.
  useEffect(() => {
    setLang(pickLang(explicitLang(), browserLang(navigator.language || ""), defaultLang))
  }, [defaultLang])

  const choose = (l: Lang) => {
    put("lang", l)
    setLang(l)
  }

  return { lang, choose }
}
