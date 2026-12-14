import { tr, type Lang, type Text } from "./i18n"

export type Item = {
  url?: string
  title?: Text
  note?: Text
  label?: Text
  icon?: string
  primary?: boolean
}

export type Data = {
  defaultLang?: string
  name?: Text
  bio?: Text
  avatar?: string
  links?: Item[]
  socials?: Item[]
}

// Never loosen this list: links.json must not be able to run code.
export function safe(url: unknown): string | null {
  if (typeof url !== "string") return null
  try {
    const p = new URL(url, location.href).protocol
    return ["https:", "http:", "mailto:", "tel:"].includes(p) ? url : null
  } catch {
    return null
  }
}

// Web links open in a new tab; mail and phone links stay put.
export function linkProps(url: string) {
  return /^https?:/i.test(url)
    ? { href: url, target: "_blank", rel: "noopener noreferrer" }
    : { href: url }
}

export type VisibleLink = Omit<Item, "url" | "title" | "note"> & {
  url: string
  title: string
  note: string
}

export type VisibleSocial = Omit<Item, "url" | "label"> & { url: string; label: string }

// A row needs a safe URL and some text; anything else is left out.
export function visibleLinks(items: Item[] | undefined, lang: Lang): VisibleLink[] {
  return (items || []).flatMap((l) => {
    const url = safe(l.url)
    const title = tr(l.title, lang)
    return url && title ? [{ ...l, url, title, note: tr(l.note, lang) }] : []
  })
}

export function visibleSocials(items: Item[] | undefined, lang: Lang): VisibleSocial[] {
  return (items || []).flatMap((s) => {
    const url = safe(s.url)
    const label = tr(s.label, lang)
    return url && label ? [{ ...s, url, label }] : []
  })
}
