// Runs in plain Node, where there is no `window`: the card must prerender closed.
import { renderToString } from "react-dom/server"

import { describe, expect, it } from "vitest"

import { PhoneGroup } from "@/features/links/components/phone-group"
import { UI } from "@/features/links/i18n"

const links = [
  {
    url: "tel:+855977361585",
    title: "Metfone",
    note: "097 736 1585",
    icon: "phone",
    primary: true,
  },
  { url: "tel:+855968288646", title: "Smart", note: "096 828 8646", icon: "phone", primary: true },
]

describe("PhoneGroup on the server", () => {
  it("renders closed in each language, with a translated toggle label", () => {
    for (const lang of ["km", "en", "zh"] as const) {
      const html = renderToString(<PhoneGroup lang={lang} links={links} />)
      expect(html).toContain('aria-expanded="false"')
      expect(html).toContain(`aria-label="${UI[lang].moreNumbers}"`)
      expect(html).toContain("097 736 1585")
      expect(html).not.toContain("096 828 8646")
    }
  })
})
