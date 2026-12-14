// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest"

import { browserLang, explicitLang, pickLang } from "@/features/links/use-language"

afterEach(() => {
  localStorage.clear()
  history.replaceState(null, "", "/")
})

describe("pickLang", () => {
  it("lets a chosen language win over defaultLang and the browser", () => {
    expect(pickLang("en", "km", "km")).toBe("en")
    expect(pickLang("zh", null, "en")).toBe("zh")
  })

  it("opens a Khmer or Chinese browser in that language, whatever defaultLang says", () => {
    expect(pickLang(null, "km", "en")).toBe("km")
    expect(pickLang(null, "zh", "km")).toBe("zh")
  })

  it("uses defaultLang for everyone else, and English when it is missing or wrong", () => {
    expect(pickLang(null, null, "km")).toBe("km")
    expect(pickLang(null, null, "fr")).toBe("en")
    expect(pickLang(null, null, undefined)).toBe("en")
  })
})

describe("browserLang", () => {
  it("matches Khmer and Chinese, with or without a region, and ignores the rest", () => {
    expect(browserLang("km-KH")).toBe("km")
    expect(browserLang("zh-CN")).toBe("zh")
    expect(browserLang("ZH")).toBe("zh")
    expect(browserLang("en-US")).toBeNull()
    expect(browserLang("")).toBeNull()
  })
})

describe("explicitLang", () => {
  it("is null when nothing was chosen", () => {
    expect(explicitLang()).toBeNull()
  })

  it("reads the saved choice, and ignores a value it doesn't know", () => {
    localStorage.setItem("lang", "km")
    expect(explicitLang()).toBe("km")
    localStorage.setItem("lang", "zh")
    expect(explicitLang()).toBe("zh")
    localStorage.setItem("lang", "fr")
    expect(explicitLang()).toBeNull()
  })

  it("lets ?lang= in the link win over the saved choice", () => {
    localStorage.setItem("lang", "en")
    history.replaceState(null, "", "/?lang=km")
    expect(explicitLang()).toBe("km")
  })
})
