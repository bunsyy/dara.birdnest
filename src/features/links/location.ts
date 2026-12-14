import { tr, type Lang } from "@/features/links/i18n"
import { safe, type ShopLocation } from "@/features/links/links"

export type Place = { address: string; lat: number; lng: number; googleMapsUrl: string }

const within = (v: unknown, max: number): v is number =>
  typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= max

// The `location` block of links.json, ready to draw, or null when there is no usable position.
// The Directions link falls back to the coordinates when the URL is missing or not allowed.
export function visibleLocation(data: ShopLocation | undefined, lang: Lang): Place | null {
  const { address, lat, lng, googleMapsUrl } = data || {}
  if (!within(lat, 90) || !within(lng, 180)) return null
  return {
    address: tr(address, lang),
    lat,
    lng,
    googleMapsUrl: safe(googleMapsUrl) || `https://www.google.com/maps?q=${lat},${lng}`,
  }
}

// Google's `hl` value for each page language. Chinese uses its full tag, as the embed expects.
const HL: Record<Lang, string> = { en: "en", km: "km", zh: "zh-CN" }

// The keyless embed. Only a string is built here, so this is safe to run during prerender.
export function mapEmbedUrl(lang: Lang, { lat, lng }: Place): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&hl=${HL[lang]}&z=16&output=embed`
}
