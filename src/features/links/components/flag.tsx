import type { ReactNode } from "react"

import type { Lang } from "@/features/links/i18n"
import { cn } from "@/lib/utils"

// Small flags, drawn here so there is no image to load and nothing to add to the build. They are
// simplified for a 20px size. Windows shows emoji flags as letters, so emoji are not used.
// English uses the UK flag. All three share one 4:3 box so the switcher lines up.
const FLAGS: Record<Lang, ReactNode> = {
  km: (
    <>
      <path fill="#032ea1" d="M0 0h640v480H0z" />
      <path fill="#e00025" d="M0 120h640v240H0z" />
      <path
        fill="#fff"
        d="M176 330h288v-22H176zM192 304h256v-20H192zM284 284v-38q0-22 12-38l12-30q4-12 12-26 8 14 12 26l12 30q12 16 12 38v38zM204 284v-26q0-14 8-26l8-18q4-8 8-16 4 8 8 16l8 18q8 12 8 26v26zM372 284v-26q0-14 8-26l8-18q4-8 8-16 4 8 8 16l8 18q8 12 8 26v26z"
      />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path
        fill="#fff"
        d="m75 0 244 181L562 0h78v62L400 241l240 178v61h-80L320 301 81 480H0v-60l239-178L0 64V0z"
      />
      <path
        fill="#c8102e"
        d="m424 281 216 159v40L369 281zm-184 20 6 35L54 480H0zM640 0v3L391 191l2-44L590 0zM0 0l239 176h-60L0 42z"
      />
      <path fill="#fff" d="M241 0v480h160V0zM0 160v160h640V160z" />
      <path fill="#c8102e" d="M0 193v96h640v-96zM273 0v480h96V0z" />
    </>
  ),
  zh: (
    <>
      <path fill="#de2910" d="M0 0h640v480H0z" />
      <path
        fill="#ffde00"
        d="M120 48l16.2 49.8h52.3l-42.3 30.7 16.1 49.7-42.3-30.7-42.3 30.7 16.1-49.7-42.3-30.7h52.3zM219.4 60.3l11.5-13.1-9-15 16 6.9 11.5-13.2-1.5 17.4 16 6.8-17 3.9-1.5 17.4-9-15zM264.2 99.4l15.7-7.7-2.5-17.2 12.2 12.5 15.6-7.7-8.1 15.4 12.1 12.5-17.2-3-8.1 15.4-2.5-17.2zM264.9 161.4l17.4-.6 4.8-16.8 6 16.4 17.4-.6-13.7 10.7 6 16.4-14.5-9.7-13.7 10.7 4.8-16.8zM221.3 201l16.3 6.2 10.9-13.7-.8 17.5 16.3 6.1-16.8 4.6-.9 17.4-9.5-14.5-16.9 4.6 10.9-13.6z"
      />
    </>
  ),
}

export function Flag({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      aria-hidden="true"
      className={cn("h-[15px]! w-5! shrink-0 rounded-[3px] ring-1 ring-foreground/20", className)}
    >
      {FLAGS[lang]}
    </svg>
  )
}
