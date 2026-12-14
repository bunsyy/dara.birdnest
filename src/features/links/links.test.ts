// @vitest-environment jsdom
import { describe, expect, it } from "vitest"

import { tr } from "@/features/links/i18n"
import { safe, visibleLinks, visibleSocials } from "@/features/links/links"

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

describe("visibleSocials", () => {
  it("drops rows without a label, and accepts a missing list", () => {
    expect(visibleSocials([{ url: "tel:+85512" }], "en")).toEqual([])
    expect(visibleSocials(undefined, "en")).toEqual([])
  })
})
