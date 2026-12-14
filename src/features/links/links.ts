import { tr, type Lang, type Text } from "./i18n"

export type Item = {
  url?: string
  title?: Text
  note?: Text
  label?: Text
  // A small label shown above this row, such as "Call to order" above two phone numbers.
  heading?: Text
  icon?: string
  primary?: boolean
  // One centred line, "title · note", in a pill. `primary` rows always look like this.
  inline?: boolean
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

export type VisibleLink = Omit<Item, "url" | "title" | "note" | "heading"> & {
  url: string
  title: string
  note: string
  heading?: string
}

export type VisibleSocial = Omit<Item, "url" | "title" | "label" | "note"> & {
  url: string
  title: string
  note: string
}

// A row needs a safe URL and some text; anything else is left out.
export function visibleLinks(items: Item[] | undefined, lang: Lang): VisibleLink[] {
  return (items || []).flatMap((l) => {
    const url = safe(l.url)
    const title = tr(l.title, lang)
    return url && title
      ? [{ ...l, url, title, note: tr(l.note, lang), heading: tr(l.heading, lang) || undefined }]
      : []
  })
}

export function visibleSocials(items: Item[] | undefined, lang: Lang): VisibleSocial[] {
  return (items || []).flatMap((s) => {
    const url = safe(s.url)
    // `title` matches links[]; `label` is the older name and still works.
    const title = tr(s.title, lang) || tr(s.label, lang)
    return url && title ? [{ ...s, url, title, note: tr(s.note, lang) }] : []
  })
}
