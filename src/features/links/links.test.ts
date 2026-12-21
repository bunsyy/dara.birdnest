// @vitest-environment jsdom
import { describe, expect, it } from "vitest"

import { tr } from "@/features/links/i18n"
import {
  blockLinks,
  safe,
  telegramUrl,
  visibleLinkGroups,
  visibleLinks,
  visibleSocials,
} from "@/features/links/links"
import { visibleLocation } from "@/features/links/location"

describe("safe", () => {
  it("allows web, mail and phone links", () => {
    for (const url of ["https://a.example", "http://a.example", "mailto:a@b.co", "tel:+85512"]) {
      expect(safe(url)).toBe(url)
    }
  })

  it("rejects anything that could run code, and non-text", () => {
    for (const url of ["javascript:alert(1)", "data:text/html,x", " JavaScript:x", 5, undefined]) {
      expect(safe(url)).toBeNull()
    }
  })
})

describe("tr", () => {
  it("picks the language, falling back to English", () => {
    expect(tr({ en: "Hi", km: "សួស្ដី" }, "km")).toBe("សួស្ដី")
    expect(tr({ en: "Hi" }, "km")).toBe("Hi")
    expect(tr({ en: "Hi", zh: "你好" }, "zh")).toBe("你好")
    expect(tr({ en: "Hi", km: "សួស្ដី" }, "zh")).toBe("Hi")
    expect(tr("Same", "km")).toBe("Same")
  })
})

describe("visibleLinks", () => {
  it("translates, and drops rows without a safe URL or a title", () => {
    const rows = visibleLinks(
      [
        { url: "https://a.example", title: { en: "Hi", km: "សួស្ដី" } },
        { url: "javascript:alert(1)", title: "Bad" },
        { url: "https://b.example" },
      ],
      "km",
    )
    expect(rows).toEqual([{ url: "https://a.example", title: "សួស្ដី", note: "" }])
  })
})

describe("visibleLinks: inline", () => {
  it("keeps inline on the row", () => {
    const rows = visibleLinks([{ url: "tel:+85513", title: "Metfone", inline: true }], "km")
    expect(rows[0].inline).toBe(true)
  })
})

describe("visibleLinkGroups", () => {
  const heading = { en: "Call to order", km: "ទូរស័ព្ទកម្មង់" }
  const shapes = (groups: ReturnType<typeof visibleLinkGroups>) =>
    groups.map((g) => [g.heading, g.links.map((l) => l.url)])

  it("translates a group's heading and keeps its rows together", () => {
    const groups = visibleLinkGroups(
      [
        {
          heading,
          items: [
            { url: "tel:1", title: "Smart" },
            { url: "tel:2", title: "Metfone" },
          ],
        },
      ],
      "km",
    )
    expect(shapes(groups)).toEqual([["ទូរស័ព្ទកម្មង់", ["tel:1", "tel:2"]]])
    expect(groups[0].links[0]).not.toHaveProperty("heading")
  })

  it("leaves the heading out when a group has none, or none for the language", () => {
    const rows = [{ url: "tel:1", title: "Smart" }]
    expect(visibleLinkGroups([{ items: rows }], "en")[0].heading).toBeUndefined()
    expect(visibleLinkGroups([{ heading: { km: "ក" }, items: rows }], "en")[0].heading).toBe("ក")
    expect(visibleLinkGroups([{ heading: {}, items: rows }], "en")[0].heading).toBeUndefined()
  })

  it("drops a group with no usable row, heading and all", () => {
    const groups = visibleLinkGroups(
      [
        { heading, items: [{ url: "javascript:alert(1)", title: "Bad" }] },
        { heading, items: [] },
        { heading: "Shop", items: [{ url: "tel:1", title: "Smart" }] },
      ],
      "en",
    )
    expect(shapes(groups)).toEqual([["Shop", ["tel:1"]]])
  })

  it("puts rows outside a group together, apart from the groups around them", () => {
    const groups = visibleLinkGroups(
      [
        { heading: "A", items: [{ url: "tel:1", title: "T" }] },
        { url: "https://a.example", title: "T" },
        { url: "https://b.example", title: "T" },
        { heading: "B", items: [{ url: "tel:2", title: "T" }] },
        { url: "https://c.example", title: "T" },
      ],
      "en",
    )
    expect(shapes(groups)).toEqual([
      ["A", ["tel:1"]],
      [undefined, ["https://a.example", "https://b.example"]],
      ["B", ["tel:2"]],
      [undefined, ["https://c.example"]],
    ])
  })

  it("still reads a heading written on a row, as files from before groups have it", () => {
    const groups = visibleLinkGroups(
      [
        { url: "tel:1", title: "T", heading },
        { url: "tel:2", title: "T" },
        { url: "tel:3", title: "T", heading: "Shop" },
        { url: "javascript:alert(1)", title: "Bad", heading: "Gone" },
      ],
      "km",
    )
    expect(shapes(groups)).toEqual([
      ["ទូរស័ព្ទកម្មង់", ["tel:1", "tel:2"]],
      ["Shop", ["tel:3"]],
    ])
    expect(groups[0].links[0]).not.toHaveProperty("heading")
  })

  it("accepts a missing list", () => {
    expect(visibleLinkGroups(undefined, "en")).toEqual([])
  })
})

describe("telegramUrl", () => {
  it("takes a full t.me link", () => {
    expect(telegramUrl("https://t.me/Seakkhim")).toBe("https://t.me/Seakkhim")
    expect(telegramUrl("https://t.me/+855966188083")).toBe("https://t.me/+855966188083")
  })

  it("builds a link from a +country-code number, ignoring spaces and dashes", () => {
    expect(telegramUrl("+855 96 618-8083")).toBe("https://t.me/+855966188083")
  })

  it("builds a link from a username, with or without the @", () => {
    expect(telegramUrl("dara_birdnest")).toBe("https://t.me/dara_birdnest")
    expect(telegramUrl(" @dara_birdnest ")).toBe("https://t.me/dara_birdnest")
  })

  it("rejects a local number, a short name, links and non-text", () => {
    for (const v of [
      "096 618 8083",
      "abcd",
      "9lives_bot",
      "https://t.me/x",
      "a b c d e",
      5,
      null,
    ]) {
      expect(telegramUrl(v)).toBeNull()
    }
  })
})

describe("visibleLinks: telegram", () => {
  it("keeps a valid Telegram link on the row, and drops a bad one without dropping the row", () => {
    const rows = visibleLinks(
      [
        { url: "tel:+85512", title: "Smart", telegram: "+85512345678" },
        { url: "tel:+85513", title: "Metfone", telegram: "javascript:alert(1)" },
        { url: "tel:+85514", title: "Cellcard" },
      ],
      "en",
    )
    expect(rows.map((r) => r.telegram)).toEqual(["https://t.me/+85512345678", undefined, undefined])
  })
})

describe("visibleSocials", () => {
  it("drops rows without a title, and accepts a missing list", () => {
    expect(visibleSocials([{ url: "tel:+85512" }], "en")).toEqual([])
    expect(visibleSocials(undefined, "en")).toEqual([])
  })

  it("translates the second line, and leaves it empty when missing", () => {
    const rows = visibleSocials(
      [
        { url: "https://a.example", title: "Instagram", note: "@a" },
        { url: "tel:+85512", title: { en: "Phone", km: "ទូរស័ព្ទ" }, note: "012 345 678" },
        { url: "https://b.example", label: "Old style: @b" },
        { url: "https://c.example", title: "New", label: "Old" },
      ],
      "km",
    )
    expect(rows.map((r) => [r.title, r.note])).toEqual([
      ["Instagram", "@a"],
      ["ទូរស័ព្ទ", "012 345 678"],
      ["Old style: @b", ""],
      ["New", ""],
    ])
  })
})

describe("blockLinks", () => {
  const row = (url: string, extra = {}) => ({ url, title: "T", note: "", primary: true, ...extra })
  const sizes = (rows: ReturnType<typeof row>[]) => blockLinks(rows).map((g) => g.links.length)

  it("joins neighbouring primary phone rows", () => {
    expect(sizes([row("tel:1"), row("tel:2"), row("tel:3")])).toEqual([3])
  })

  it("puts a primary Telegram link in the same block", () => {
    expect(sizes([row("tel:1"), row("tel:2"), row("https://t.me/+85512")])).toEqual([3])
  })

  it("keeps a phone row that isn't primary in the block of the primary one before it", () => {
    expect(sizes([row("tel:1"), row("tel:2", { primary: false })])).toEqual([2])
    expect(sizes([row("tel:1"), row("https://t.me/+85512", { primary: false })])).toEqual([2])
    expect(
      sizes([row("tel:1"), row("tel:2", { primary: false }), row("tel:3", { primary: false })]),
    ).toEqual([3])
  })

  it("keeps other rows apart", () => {
    expect(sizes([row("tel:1"), row("https://a.example"), row("tel:2")])).toEqual([1, 1, 1])
    expect(sizes([row("tel:1", { primary: false }), row("tel:2")])).toEqual([1, 1])
    expect(sizes([row("tel:1", { primary: false }), row("tel:2", { primary: false })])).toEqual([
      1, 1,
    ])
    expect(sizes([row("tel:1"), row("https://a.example", { primary: false })])).toEqual([1, 1])
  })
})

describe("visibleLocation", () => {
  it("translates the address and keeps a safe URL", () => {
    const data = { address: { en: "A", km: "ក" }, lat: 11.5, lng: 104.9 }
    expect(visibleLocation({ ...data, googleMapsUrl: "https://maps.example" }, "km")).toEqual({
      address: "ក",
      lat: 11.5,
      lng: 104.9,
      googleMapsUrl: "https://maps.example",
    })
  })

  it("falls back to the coordinates for a missing or unsafe URL", () => {
    for (const googleMapsUrl of [undefined, "", "javascript:alert(1)"]) {
      expect(visibleLocation({ lat: 1, lng: 2, googleMapsUrl }, "en")?.googleMapsUrl).toBe(
        "https://www.google.com/maps?q=1,2",
      )
    }
  })

  it("hides the card without a usable position", () => {
    expect(visibleLocation(undefined, "en")).toBeNull()
    expect(visibleLocation({ lat: 1 }, "en")).toBeNull()
    expect(visibleLocation({ lat: 91, lng: 2 }, "en")).toBeNull()
    expect(visibleLocation({ lat: "1" as unknown as number, lng: 2 }, "en")).toBeNull()
  })
})
