import { tr, type Lang, type Text } from "./i18n.ts"

export type Item = {
  url?: string
  title?: Text
  note?: Text
  label?: Text
  icon?: string
  primary?: boolean
  // One centred line, "title · note", in a pill. `primary` rows always look like this.
  inline?: boolean
  // This number is also on Telegram: a "https://t.me/..." link. A phone row then gets a small
  // Telegram button beside the call area.
  telegram?: string
}

// Rows shown together under one small label, such as "Call to order" above two phone numbers.
export type LinkGroup = {
  heading?: Text
  items: Item[]
}

// Before groups, a row carried its own `heading`. That is still read, so old files keep working.
type HeadedRow = Item & { heading?: Text }

// An entry of `links`: a group, or a single row that needs no heading.
export type LinkEntry = LinkGroup | HeadedRow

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
  links?: LinkEntry[]
  socials?: Item[]
}

// Never loosen this list: links.json must not be able to run code.
export function safe(url: unknown): string | null {
  if (typeof url !== "string") return null
  try {
    // There is no `location` while the page is prerendered; any base gives the same protocol.
    const base = typeof location === "undefined" ? "https://localhost/" : location.href
    const p = new URL(url, base).protocol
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

export type VisibleLink = Omit<Item, "url" | "title" | "note" | "telegram"> & {
  url: string
  title: string
  note: string
  // The ready-to-open https://t.me/ link, already checked.
  telegram?: string
}

export type VisibleSocial = Omit<Item, "url" | "title" | "label" | "note"> & {
  url: string
  title: string
  note: string
}

// Turns `telegram` from links.json into a t.me link. It takes a "https://t.me/..." link, or just
// the part after the slash. A phone number must start with "+" and include the country code,
// because t.me reads the digits as they are. Anything else must look like a Telegram username
// (5 to 32 letters, digits or underscores, starting with a letter).
export function telegramUrl(value: unknown): string | null {
  if (typeof value !== "string") return null
  const v = value.trim().replace(/^(https:\/\/t\.me\/|@)/i, "")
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
            // A bad value only drops the Telegram button, never the call row.
            telegram: telegramUrl(l.telegram) ?? undefined,
          },
        ]
      : []
  })
}

export type VisibleLinkGroup = { heading?: string; links: VisibleLink[] }

const isGroup = (e: LinkEntry): e is LinkGroup => Array.isArray((e as LinkGroup).items)

// Sorts `links` into groups. A group keeps its own rows and heading. Rows outside a group share
// one heading-less group until the next group, or until an older row that has its own `heading`
// starts a new one, so a file written before groups draws exactly as it did.
export function visibleLinkGroups(
  entries: LinkEntry[] | undefined,
  lang: Lang,
): VisibleLinkGroup[] {
  const groups: VisibleLinkGroup[] = []
  let loose: VisibleLinkGroup | null = null
  for (const entry of entries || []) {
    if (isGroup(entry)) {
      loose = null
      const links = visibleLinks(entry.items, lang)
      // A group with no usable row is left out, heading and all.
      if (links.length) groups.push({ heading: tr(entry.heading, lang) || undefined, links })
      continue
    }
    const { heading, ...item } = entry
    const [link] = visibleLinks([item], lang)
    if (!link) continue
    const text = tr(heading, lang) || undefined
    if (!loose || text) groups.push((loose = { heading: text, links: [] }))
    loose.links.push(link)
  }
  return groups
}

export function visibleSocials(items: Item[] | undefined, lang: Lang): VisibleSocial[] {
  return (items || []).flatMap((s) => {
    const url = safe(s.url)
    // `title` matches links[]; `label` is the older name and still works.
    const title = tr(s.title, lang) || tr(s.label, lang)
    return url && title ? [{ ...s, url, title, note: tr(s.note, lang) }] : []
  })
}

// A call row, or a Telegram link, which sits in the same block as the numbers.
const isPhone = (l: VisibleLink) => /^(tel:|https:\/\/t\.me\/)/i.test(l.url)

// A primary phone row opens a block, and the phone rows right after it join it: the first is the
// main number, the rest fold away. A joined row that isn't primary keeps its quieter look inside
// the card; on its own it is an ordinary card. Call it on one group's rows, so a heading always
// starts a new block.
export function blockLinks(links: VisibleLink[]) {
  const blocks: { phone: boolean; links: VisibleLink[] }[] = []
  for (const link of links) {
    const phone = isPhone(link)
    const last = blocks.at(-1)
    if (phone && last?.phone) last.links.push(link)
    else blocks.push({ phone: phone && Boolean(link.primary), links: [link] })
  }
  return blocks
}
