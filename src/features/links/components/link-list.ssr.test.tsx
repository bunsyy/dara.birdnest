// Runs in plain Node, like the real prerender: the heading and the blocks must come out in order.
import { renderToString } from "react-dom/server"

import { describe, expect, it } from "vitest"

import { LinkList } from "@/features/links/components/link-list"
import type { VisibleLinkGroup } from "@/features/links/links"

const phone = (url: string, note: string) => ({ url, title: "Smart", note, primary: true })

describe("LinkList on the server", () => {
  it("shows a group's heading once, above the group, and none for a group without one", () => {
    const groups: VisibleLinkGroup[] = [
      {
        heading: "Call to order",
        links: [phone("tel:+85512", "012 111 111"), phone("tel:+85513", "013 222 222")],
      },
      { links: [{ url: "https://a.example", title: "Website", note: "" }] },
    ]
    const html = renderToString(<LinkList lang="en" groups={groups} />)
    expect(html.match(/<h2/g)).toHaveLength(1)
    expect(html.indexOf("Call to order")).toBeLessThan(html.indexOf("012 111 111"))
    expect(html.indexOf("012 111 111")).toBeLessThan(html.indexOf("Website"))
    // Both numbers sit in the one card, so there is a single toggle.
    expect(html.match(/aria-expanded/g)).toHaveLength(1)
  })

  it("keeps a number that isn't primary in the card of the one before it", () => {
    const groups: VisibleLinkGroup[] = [
      {
        links: [
          phone("tel:+85512", "012 111 111"),
          { ...phone("tel:+85513", "013 222 222"), primary: false },
        ],
      },
    ]
    const html = renderToString(<LinkList lang="en" groups={groups} />)
    expect(html.match(/aria-expanded/g)).toHaveLength(1)
    expect(html.match(/<li/g)).toHaveLength(1)
  })
})
