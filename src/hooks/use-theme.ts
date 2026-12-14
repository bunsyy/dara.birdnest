import { useEffect, useSyncExternalStore } from "react"

import { get, put } from "@/lib/storage"

// The .dark class is the source of truth: the script in the document head sets it before
// first paint, so the prerendered HTML and React never disagree about the theme.
function apply(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark)
  // theme-color stays hex: some phone browsers ignore oklch() here.
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = dark ? "#0b0c0e" : "#eef0f3"
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const isDark = () => document.documentElement.classList.contains("dark")

export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false)

  // Follow the device until the visitor chooses.
  useEffect(() => {
    apply(isDark())
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)")
    const follow = (e: MediaQueryListEvent) => {
      if (!get("theme")) apply(e.matches)
    }
    mq?.addEventListener?.("change", follow)
    return () => mq?.removeEventListener?.("change", follow)
  }, [])

  const toggle = () => {
    put("theme", dark ? "light" : "dark")
    apply(!dark)
  }

  return { dark, toggle }
}
