// @vitest-environment jsdom
import { act } from "react"
import { createRoot, type Root } from "react-dom/client"

import { afterEach, beforeEach, describe, expect, it } from "vitest"

import { LocationCard } from "@/features/links/components/location-card"
import type { Lang } from "@/features/links/i18n"
import { mapEmbedUrl, type Place } from "@/features/links/location"

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const place: Place = {
  address: "Street 11",
  lat: 11.5285,
  lng: 104.958556,
  googleMapsUrl: "https://maps.example/dir",
}

let host: HTMLDivElement
let root: Root

const show = (lang: Lang) => act(() => root.render(<LocationCard lang={lang} place={place} />))
const toggle = () => act(() => host.querySelector("button")!.click())
const iframe = () => host.querySelector("iframe")

beforeEach(() => {
  host = document.createElement("div")
  document.body.append(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe("LocationCard", () => {
  it("loads the map on the first open and keeps it when closed", () => {
    show("en")
    const button = host.querySelector("button")!
    expect(iframe()).toBeNull()
    expect(button.getAttribute("aria-expanded")).toBe("false")

    toggle()
    expect(button.getAttribute("aria-expanded")).toBe("true")
    const map = iframe()!
    expect(map.getAttribute("src")).toBe(mapEmbedUrl("en", place))

    toggle()
    expect(button.getAttribute("aria-expanded")).toBe("false")
    expect(iframe()).toBe(map)
  })

  it("keeps the closed panel out of reach of the keyboard and screen readers", () => {
    show("en")
    const panel = host.querySelector<HTMLElement>("[role=region]")!
    expect(panel.hasAttribute("inert")).toBe(true)
    toggle()
    expect(panel.hasAttribute("inert")).toBe(false)
    expect(host.querySelector("button")!.getAttribute("aria-controls")).toBe(panel.id)
  })

  it("follows the language once open", () => {
    show("km")
    toggle()
    expect(iframe()!.getAttribute("src")).toContain("&hl=km&")
    show("zh")
    expect(iframe()!.getAttribute("src")).toContain("&hl=zh-CN&")
  })
})
