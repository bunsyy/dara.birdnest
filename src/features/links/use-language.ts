import { useEffect, useState } from "react"

import { isLang, type Lang } from "@/features/links/i18n"
import { get, put } from "@/lib/storage"

// ?lang=km in the link wins, then the saved choice.
export function explicitLang(): Lang | null {
  const q = new URLSearchParams(location.search).get("lang")
  if (isLang(q)) return q
  const saved = get("lang")
  return isLang(saved) ? saved : null
}

const khmerBrowser = () => /^km/i.test(navigator.language || "")

// A chosen language always wins; defaultLang only decides for visitors who haven't chosen.
export function pickLang(explicit: Lang | null, khmer: boolean, defaultLang?: string): Lang {
  if (explicit) return explicit
  if (khmer) return "km"
  return isLang(defaultLang) ? defaultLang : "en"
}

export function useLanguage(defaultLang?: string) {
  // The prerendered HTML is Khmer; the visitor's language is applied after it loads.
  const [lang, setLang] = useState<Lang>("km")

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Runs on load, and again when links.json arrives with its defaultLang.
  useEffect(() => {
    setLang(pickLang(explicitLang(), khmerBrowser(), defaultLang))
  }, [defaultLang])

  const choose = (l: Lang) => {
    put("lang", l)
    setLang(l)
  }

  return { lang, choose }
}
