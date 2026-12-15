// Runs in plain Node, like the real prerender: there is no `location` here.
import { describe, expect, it } from "vitest"

import { safe, visibleLinkGroups } from "@/features/links/links"

describe("links while prerendering", () => {
  it("still lets a safe link through, and still blocks an unsafe one", () => {
    expect(typeof location).toBe("undefined")
    expect(safe("https://a.example")).toBe("https://a.example")
    expect(safe("tel:+85512")).toBe("tel:+85512")
    expect(safe("javascript:alert(1)")).toBeNull()
  })

  it("keeps the rows of a group", () => {
    const groups = visibleLinkGroups([{ items: [{ title: "Call", url: "tel:+85512" }] }], "en")
    expect(groups[0].links).toHaveLength(1)
  })
})
