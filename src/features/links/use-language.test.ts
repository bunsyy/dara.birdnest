// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest"

import { explicitLang, pickLang } from "@/features/links/use-language"

afterEach(() => {
  localStorage.clear()
  history.replaceState(null, "", "/")
})

describe("pickLang", () => {
  it("lets a chosen language win over defaultLang and the browser", () => {
    expect(pickLang("en", true, "km")).toBe("en")
    expect(pickLang("km", false, "en")).toBe("km")
  })

  it("opens a Khmer browser in Khmer, whatever defaultLang says", () => {
    expect(pickLang(null, true, "en")).toBe("km")
  })

  it("uses defaultLang for everyone else, and English when it is missing or wrong", () => {
    expect(pickLang(null, false, "km")).toBe("km")
    expect(pickLang(null, false, "fr")).toBe("en")
    expect(pickLang(null, false, undefined)).toBe("en")
  })
})

describe("explicitLang", () => {
  it("is null when nothing was chosen", () => {
    expect(explicitLang()).toBeNull()
  })

  it("reads the saved choice, and ignores a value it doesn't know", () => {
    localStorage.setItem("lang", "km")
    expect(explicitLang()).toBe("km")
    localStorage.setItem("lang", "fr")
    expect(explicitLang()).toBeNull()
  })

  it("lets ?lang= in the link win over the saved choice", () => {
    localStorage.setItem("lang", "en")
    history.replaceState(null, "", "/?lang=km")
    expect(explicitLang()).toBe("km")
  })
})
