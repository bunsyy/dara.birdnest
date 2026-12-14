// Runs in plain Node, where there is no `window`: if the card touched it, this would throw.
import { renderToString } from "react-dom/server"

import { describe, expect, it } from "vitest"

import { LocationCard } from "@/features/links/components/location-card"
import { UI } from "@/features/links/i18n"
import type { Place } from "@/features/links/location"

const place: Place = {
  address: "Street 11",
  lat: 11.5285,
  lng: 104.958556,
  googleMapsUrl: "https://maps.example/dir",
}

describe("LocationCard on the server", () => {
  it("renders closed, in each language, without a map request", () => {
    for (const lang of ["km", "en", "zh"] as const) {
      const html = renderToString(<LocationCard lang={lang} place={place} />)
      expect(html).toContain(UI[lang].locationTitle)
      expect(html).toContain(place.address)
      expect(html).toContain('aria-expanded="false"')
      expect(html).not.toContain("<iframe")
    }
  })

  it("opens Directions in a new tab, safely", () => {
    const html = renderToString(<LocationCard lang="en" place={place} />)
    expect(html).toContain(`href="${place.googleMapsUrl}"`)
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
  })
})
