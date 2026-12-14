// @vitest-environment jsdom
import { readFileSync } from "node:fs"

import { describe, expect, it } from "vitest"

import { safe } from "@/features/links/links"
import { mapEmbedUrl, visibleLocation, type Place } from "@/features/links/location"

const place: Place = {
  address: "Street 11",
  lat: 11.5285,
  lng: 104.958556,
  googleMapsUrl: "https://maps.example/dir",
}

describe("mapEmbedUrl", () => {
  const { lat, lng } = place

  it("uses the page language for the map, with Chinese as zh-CN", () => {
    expect(mapEmbedUrl("en", place)).toBe(
      `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=16&output=embed`,
    )
    expect(mapEmbedUrl("km", place)).toContain("&hl=km&")
    expect(mapEmbedUrl("zh", place)).toContain("&hl=zh-CN&")
  })

  it("takes the position from the place it is given", () => {
    expect(mapEmbedUrl("en", { ...place, lat: 1, lng: 2 })).toContain("?q=1,2&")
  })
})

describe("the location block in public/links.json", () => {
  it("has a usable position and a directions link that links.ts allows", () => {
    const data = JSON.parse(readFileSync("public/links.json", "utf8"))
    const shop = visibleLocation(data.location, "en")
    expect(shop).not.toBeNull()
    expect(safe(shop!.googleMapsUrl)).toBe(shop!.googleMapsUrl)
  })
})
