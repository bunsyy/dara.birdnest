import { describe, expect, it } from "vitest"

import type { Data } from "@/features/links/links"
import { buildJsonLd, buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from "@/features/links/seo"

const data: Data = {
  name: { en: "Dara Bird's Nest", km: "តារា", zh: "Dara 燕窩" },
  bio: { en: "Fresh bird's nest.\nNo preservatives." },
  avatar: "logo.svg",
  location: {
    address: { en: "St. P11, Phnom Penh" },
    lat: 11.5,
    lng: 104.9,
    googleMapsUrl: "https://www.google.com/maps?q=11.5,104.9",
  },
  links: [
    {
      heading: "Call",
      items: [
        {
          title: "Metfone",
          note: "097 736 1585",
          url: "tel:+855977361585",
          telegram: "+855977361585",
        },
        { title: "Smart", note: "096 618 8083", url: "tel:+855966188083" },
      ],
    },
    { title: "Website", url: "https://a.example" },
  ],
  socials: [{ title: "Facebook", url: "https://www.facebook.com/x", note: "@x" }],
}

describe("buildJsonLd", () => {
  it("describes the business from links.json", () => {
    const ld = buildJsonLd(data, "https://u.github.io/r/")
    expect(ld["@type"]).toBe("LocalBusiness")
    expect(ld.name).toBe("Dara Bird's Nest")
    expect(ld.alternateName).toEqual(["តារា", "Dara 燕窩"])
    expect(ld.description).toBe("Fresh bird's nest. No preservatives.")
    expect(ld.telephone).toEqual(["+855977361585", "+855966188083"])
    expect(ld.sameAs).toEqual(["https://www.facebook.com/x"])
    expect(ld.url).toBe("https://u.github.io/r/")
    expect(ld.image).toBe("https://u.github.io/r/logo.svg")
    expect(ld.geo).toMatchObject({ latitude: 11.5, longitude: 104.9 })
  })

  it("leaves out what it has no data for, including the address-based fields", () => {
    const ld = buildJsonLd({ name: "Shop", bio: "Hi" }, "")
    expect(ld).not.toHaveProperty("url")
    expect(ld).not.toHaveProperty("image")
    expect(ld).not.toHaveProperty("telephone")
    expect(ld).not.toHaveProperty("address")
    expect(ld).not.toHaveProperty("geo")
  })
})

describe("generated files", () => {
  it("llms.txt lists the numbers and the place", () => {
    const txt = buildLlmsTxt(data, "https://u.github.io/r/")
    expect(txt).toContain("# Dara Bird's Nest (តារា)")
    expect(txt).toContain("- Metfone: 097 736 1585")
    expect(txt).toContain("- St. P11, Phnom Penh")
    expect(txt).toContain("[Facebook](https://www.facebook.com/x): @x")
  })

  it("robots.txt names the sitemap only when the address is known", () => {
    expect(buildRobotsTxt("https://u.github.io/r/")).toContain(
      "Sitemap: https://u.github.io/r/sitemap.xml",
    )
    expect(buildRobotsTxt("")).not.toContain("Sitemap")
  })

  it("sitemap.xml holds the page and the date", () => {
    const xml = buildSitemapXml("https://u.github.io/r/", "2026-12-15")
    expect(xml).toContain("<loc>https://u.github.io/r/</loc>")
    expect(xml).toContain("<lastmod>2026-12-15</lastmod>")
  })
})
