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
  // This number is also on Telegram: a +855 number or a username. A phone row then gets a small
  // Telegram button beside the call area.
  telegram?: string
}

// The shop on the location card. Without `lat` and `lng` there is no card.
export type ShopLocation = {
  address?: Text
  lat?: number
  lng?: number
  googleMapsUrl?: string
}

export type Data = {
  defaultLang?: string
  name?: Text
  bio?: Text
  avatar?: string
  location?: ShopLocation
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

export type VisibleLink = Omit<Item, "url" | "title" | "note" | "heading" | "telegram"> & {
  url: string
  title: string
  note: string
  heading?: string
  // The ready-to-open https://t.me/ link, already checked.
  telegram?: string
}

export type VisibleSocial = Omit<Item, "url" | "title" | "label" | "note"> & {
  url: string
  title: string
  note: string
}

// Turns `telegram` from links.json into a t.me link. A phone number must start with "+" and
// include the country code, because t.me reads the digits as they are. Anything else must look
// like a Telegram username (5 to 32 letters, digits or underscores, starting with a letter).
export function telegramUrl(value: unknown): string | null {
  if (typeof value !== "string") return null
  const v = value.trim().replace(/^@/, "")
  if (/^\+\d[\d\s-]{6,}$/.test(v)) return `https://t.me/+${v.replace(/\D/g, "")}`
  return /^[A-Za-z]\w{4,31}$/.test(v) ? `https://t.me/${v}` : null
}

// A row needs a safe URL and some text; anything else is left out.
export function visibleLinks(items: Item[] | undefined, lang: Lang): VisibleLink[] {
  return (items || []).flatMap((l) => {
    const url = safe(l.url)
    const title = tr(l.title, lang)
    return url && title
      ? [
          {
            ...l,
            url,
            title,
            note: tr(l.note, lang),
            heading: tr(l.heading, lang) || undefined,
            // A bad value only drops the Telegram button, never the call row.
            telegram: telegramUrl(l.telegram) ?? undefined,
          },
        ]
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

// A primary call row, or a primary Telegram link, which sits in the same block as the numbers.
const isPhoneButton = (l: VisibleLink) =>
  Boolean(l.primary) && /^(tel:|https:\/\/t\.me\/)/i.test(l.url)

// Neighbouring primary phone rows share one block: the first is the main number, the rest fold
// away. A heading starts a new block.
export function groupLinks(links: VisibleLink[]) {
  const groups: { phone: boolean; links: VisibleLink[] }[] = []
  for (const link of links) {
    const phone = isPhoneButton(link)
    const last = groups.at(-1)
    if (phone && last?.phone && !link.heading) last.links.push(link)
    else groups.push({ phone, links: [link] })
  }
  return groups
}
