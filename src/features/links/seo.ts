// Everything search engines and AI crawlers read: the JSON-LD block and the plain files written at
// build time. Relative imports with ".ts": vite.config.ts loads this file before the "@/" alias
// exists, and Vite wants the extension there.
import { tr } from "./i18n.ts"
import { visibleLinkGroups, visibleSocials, type Data } from "./links.ts"

// schema.org wants a country code. Change it if the shop moves.
const COUNTRY = "KH"

const oneLine = (s: string) => s.replace(/\s+/g, " ").trim()

// "tel:+855977361585" -> "+855977361585". Telegram rows are left out.
function phones(data: Data): string[] {
  return visibleLinkGroups(data.links, "en")
    .flatMap((g) => g.links)
    .filter((l) => /^tel:/i.test(l.url))
    .map((l) => l.url.slice(4))
}

// schema.org LocalBusiness: tells Google and AI tools who the business is, how to call it and
// where it is, in a form a script can read. Fields without data are left out.
export function buildJsonLd(data: Data, siteUrl: string): Record<string, unknown> {
  const names = [tr(data.name, "en"), tr(data.name, "km"), tr(data.name, "zh")]
  const [name, ...others] = [...new Set(names.filter(Boolean))]
  const tel = phones(data)
  const place = data.location
  const hasPlace = typeof place?.lat === "number" && typeof place.lng === "number"
  const address = tr(place?.address, "en")
  const sameAs = visibleSocials(data.socials, "en")
    .map((s) => s.url)
    .filter((u) => /^https:/i.test(u))

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name,
    ...(others.length && { alternateName: others }),
    description: oneLine(tr(data.bio, "en")),
    ...(siteUrl && { url: siteUrl }),
    ...(siteUrl && data.avatar && { image: new URL(data.avatar, siteUrl).href }),
    ...(tel.length && { telephone: tel.length === 1 ? tel[0] : tel }),
    ...(address && {
      address: { "@type": "PostalAddress", streetAddress: address, addressCountry: COUNTRY },
    }),
    ...(hasPlace && {
      geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng },
    }),
    ...(place?.googleMapsUrl &&
      /^https:/i.test(place.googleMapsUrl) && { hasMap: place.googleMapsUrl }),
    ...(sameAs.length && { sameAs }),
  }
}

// A summary in plain text for AI tools (the llms.txt convention). It reads links.json, so there
// is no second copy of the phone numbers to keep up to date.
export function buildLlmsTxt(data: Data, siteUrl: string): string {
  const en = tr(data.name, "en")
  const km = tr(data.name, "km")
  const title = km && km !== en ? `${en} (${km})` : en || "Links"
  const out = [`# ${title}`, "", `> ${oneLine(tr(data.bio, "en"))}`, ""]
  if (siteUrl) out.push(`Website: ${siteUrl}`, "")

  const calls = visibleLinkGroups(data.links, "en")
    .flatMap((g) => g.links)
    .filter((l) => /^tel:/i.test(l.url))
  if (calls.length) {
    out.push("## Contact", "")
    for (const l of calls) out.push(`- ${l.title}: ${l.note || l.url.slice(4)}`)
    out.push("")
  }

  const address = tr(data.location?.address, "en")
  if (address) {
    out.push("## Location", "", `- ${address}`)
    if (data.location?.googleMapsUrl) out.push(`- Map: ${data.location.googleMapsUrl}`)
    out.push("")
  }

  const socials = visibleSocials(data.socials, "en")
  if (socials.length) {
    out.push("## Social accounts", "")
    for (const s of socials) out.push(`- [${s.title}](${s.url})${s.note ? `: ${s.note}` : ""}`)
    out.push("")
  }

  out.push("The page is available in Khmer, English and Chinese (Traditional).", "")
  return out.join("\n")
}

export function buildRobotsTxt(siteUrl: string): string {
  const lines = ["User-agent: *", "Allow: /"]
  if (siteUrl) lines.push("", `Sitemap: ${siteUrl}sitemap.xml`)
  return lines.join("\n") + "\n"
}

export function buildSitemapXml(siteUrl: string, today: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`
}
