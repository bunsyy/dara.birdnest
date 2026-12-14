// @vitest-environment jsdom
import { describe, expect, it } from "vitest"

import { safe } from "@/features/links/links"
import { SHOP_LOCATION, mapEmbedUrl } from "@/features/links/location"

describe("mapEmbedUrl", () => {
  const { lat, lng } = SHOP_LOCATION

  it("uses the page language for the map, with Chinese as zh-CN", () => {
    expect(mapEmbedUrl("en")).toBe(
      `https://maps.google.com/maps?q=${lat},${lng}&hl=en&z=16&output=embed`,
    )
    expect(mapEmbedUrl("km")).toContain("&hl=km&")
    expect(mapEmbedUrl("zh")).toContain("&hl=zh-CN&")
  })

  it("takes the position from the place it is given", () => {
    expect(mapEmbedUrl("en", { lat: 1, lng: 2, googleMapsUrl: "https://a.example" })).toContain(
      "?q=1,2&",
    )
  })
})

describe("SHOP_LOCATION", () => {
  it("has a directions link that links.ts allows", () => {
    expect(safe(SHOP_LOCATION.googleMapsUrl)).toBe(SHOP_LOCATION.googleMapsUrl)
  })
})
