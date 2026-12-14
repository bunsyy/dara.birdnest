import { useEffect, useState } from "react"

import type { Data } from "@/features/links/links"

// Loads links.json once. A missing file or invalid JSON sets `failed`; valid JSON with the
// wrong shape is caught later by the ErrorBoundary around Profile.
export function useLinksData() {
  const [data, setData] = useState<Data | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}links.json`, { cache: "no-cache" })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then((d: unknown) => {
        // `null` or a bare number is valid JSON but nothing to draw: show the error, not a blank page.
        if (!d || typeof d !== "object") throw new Error("links.json is not an object")
        setData(d as Data)
      })
      .catch(() => setFailed(true))
  }, [])

  return { data, failed }
}
