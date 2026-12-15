// @vitest-environment jsdom
import { act } from "react"
import { createRoot, type Root } from "react-dom/client"

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { PhoneGroup } from "@/features/links/components/phone-group"
import { UI } from "@/features/links/i18n"
import type { VisibleLink } from "@/features/links/links"

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const links: VisibleLink[] = [
  {
    url: "tel:+855977361585",
    title: "Metfone",
    note: "097 736 1585",
    icon: "phone",
    primary: true,
  },
  { url: "tel:+855968288646", title: "Smart", note: "096 828 8646", icon: "phone", primary: true },
  {
    url: "https://t.me/+85512345678",
    title: "Telegram",
    note: "012 345 678",
    icon: "send",
    primary: true,
  },
]

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  host = document.createElement("div")
  document.body.append(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

describe("PhoneGroup", () => {
  it("dials the main number from its own link, apart from the toggle", () => {
    act(() => root.render(<PhoneGroup lang="en" links={links} />))
    const dial = host.querySelector("a")!
    const toggle = host.querySelector<HTMLButtonElement>("button[aria-expanded]")!
    expect(dial.getAttribute("href")).toBe("tel:+855977361585")
    expect(dial.textContent).toContain("097 736 1585")
    expect(dial.contains(toggle)).toBe(false)
    expect(toggle.textContent).toContain(UI.en.otherNumbers)
    expect(toggle.textContent).toContain("2")
    expect(toggle.getAttribute("aria-label")).toBe(UI.en.moreNumbers)
  })

  it("opens and closes the other numbers", () => {
    act(() => root.render(<PhoneGroup lang="en" links={links} />))
    const toggle = host.querySelector<HTMLButtonElement>("button[aria-expanded]")!
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    expect(host.querySelectorAll("a")).toHaveLength(1)

    act(() => toggle.click())
    expect(toggle.getAttribute("aria-expanded")).toBe("true")
    const hrefs = [...host.querySelectorAll("a")].map((a) => a.getAttribute("href"))
    expect(hrefs).toEqual(["tel:+855977361585", "tel:+855968288646", "https://t.me/+85512345678"])
    const telegram = host.querySelectorAll("a")[2]
    expect(telegram.getAttribute("target")).toBe("_blank")
    expect(telegram.getAttribute("rel")).toBe("noopener noreferrer")
  })

  it("adds a Telegram button beside a number that has Telegram, apart from the dial link", () => {
    const withTelegram: VisibleLink[] = [
      { ...links[0], telegram: "https://t.me/+855977361585" },
      { ...links[1], telegram: "https://t.me/+855968288646" },
    ]
    act(() => root.render(<PhoneGroup lang="en" links={withTelegram} />))
    const [dial, telegram] = [...host.querySelectorAll("a")]
    expect(dial.getAttribute("href")).toBe("tel:+855977361585")
    expect(telegram.getAttribute("href")).toBe("https://t.me/+855977361585")
    expect(telegram.getAttribute("aria-label")).toBe(UI.en.telegram)
    expect(telegram.textContent).toBe(`${UI.en.message}Telegram`)
    expect(telegram.getAttribute("target")).toBe("_blank")
    expect(telegram.getAttribute("rel")).toBe("noopener noreferrer")
    expect(dial.contains(telegram)).toBe(false)

    act(() => host.querySelector<HTMLButtonElement>("button[aria-expanded]")!.click())
    const hrefs = [...host.querySelectorAll("a")].map((a) => a.getAttribute("href"))
    expect(hrefs).toEqual([
      "tel:+855977361585",
      "https://t.me/+855977361585",
      "tel:+855968288646",
      "https://t.me/+855968288646",
    ])
  })

  it("adds no second button to a row that already opens Telegram", () => {
    const row: VisibleLink = { ...links[2], telegram: "https://t.me/+85512345678" }
    act(() => root.render(<PhoneGroup lang="en" links={[links[0], row]} />))
    act(() => host.querySelector<HTMLButtonElement>("button[aria-expanded]")!.click())
    expect(host.querySelectorAll("a")).toHaveLength(2)
  })

  it("tints only a row that isn't primary", () => {
    const quiet: VisibleLink = { ...links[1], primary: false }
    act(() => root.render(<PhoneGroup lang="en" links={[links[0], quiet, links[1]]} />))
    act(() => host.querySelector<HTMLButtonElement>("button[aria-expanded]")!.click())
    const [main, second, third] = [...host.querySelectorAll("a")].map((a) => a.parentElement!)
    expect(main.className).not.toContain("bg-primary-foreground/10")
    expect(second.className).toContain("bg-primary-foreground/10")
    expect(third.className).not.toContain("bg-primary-foreground/10")
  })

  it("marks the first number as the main one, only when there are others", () => {
    act(() => root.render(<PhoneGroup lang="en" links={links} />))
    act(() => host.querySelector<HTMLButtonElement>("button[aria-expanded]")!.click())
    const [main, second] = [...host.querySelectorAll("a")]
    expect(main.textContent).toContain(UI.en.mainNumber)
    expect(second.textContent).not.toContain(UI.en.mainNumber)

    act(() => root.render(<PhoneGroup lang="en" links={links.slice(0, 1)} />))
    expect(host.textContent).not.toContain(UI.en.mainNumber)
  })

  it("copies a number without spaces, apart from the dial link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    act(() => root.render(<PhoneGroup lang="en" links={links.slice(0, 1)} />))
    const copy = host.querySelector("button")!
    expect(copy.getAttribute("aria-label")).toBe(`${UI.en.copy} 097 736 1585`)
    expect(host.querySelector("a")!.contains(copy)).toBe(false)

    await act(async () => copy.click())
    expect(writeText).toHaveBeenCalledWith("0977361585")
    expect(host.querySelector("[role=status]")!.textContent).toBe(UI.en.copied)
  })

  it("claims no copy when the browser refuses the clipboard", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"))
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    act(() => root.render(<PhoneGroup lang="en" links={links.slice(0, 1)} />))
    await act(async () => host.querySelector("button")!.click())
    expect(host.querySelector("[role=status]")!.textContent).toBe("")
  })

  it("shows no toggle for a single number", () => {
    act(() => root.render(<PhoneGroup lang="en" links={links.slice(0, 1)} />))
    expect(host.querySelector<HTMLButtonElement>("button[aria-expanded]")).toBeNull()
  })
})
