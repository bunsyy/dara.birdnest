import { useSyncExternalStore } from "react"

import { put } from "@/lib/storage"

// The .dark class is the source of truth: the script in the document head sets it before
// first paint, so the prerendered HTML and React never disagree about the theme.
function apply(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark)
  // theme-color stays hex: some phone browsers ignore oklch() here.
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = dark ? "#114c5d" : "#faf7ee"
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ["class"] })
  return () => observer.disconnect()
}

const isDark = () => document.documentElement.classList.contains("dark")

export function useTheme() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false)

  const toggle = () => {
    put("theme", dark ? "light" : "dark")
    apply(!dark)
  }

  return { dark, toggle }
}
