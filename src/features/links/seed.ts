import type { Data } from "@/features/links/links"

import raw from "../../../public/links.json?raw"

// links.json as it was when the site was built. Search engines and AI crawlers read the
// prerendered HTML without running scripts, so the page is drawn from this copy first. Read as
// text so a typo in the file gives `null` here, not a failed build: the page then falls back to
// fetching links.json and shows its short error message.
function parse(): Data | null {
  try {
    const d: unknown = JSON.parse(raw)
    return d && typeof d === "object" ? (d as Data) : null
  } catch {
    return null
  }
}

export const seed = parse()
