import type { ReactNode } from "react"

import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import { tr } from "@/features/links/i18n"
import { seed } from "@/features/links/seed"
import { buildJsonLd } from "@/features/links/seo"

import appCss from "../styles.css?url"

// Chat apps and search engines read these without running scripts. Edit them here.
const TITLE = "តារា ទឹកត្រចៀកកាំធម្មជាតិ - Dara Bird's Nest"
const DESCRIPTION =
  "មានលក់សំបុកត្រចៀកកាំ និងទឹកមាត់ត្រចៀកកាំធម្មជាតិចំហុយថ្មីៗ មិនមានដាក់សារធាតុរក្សាទុក កម្មង់ភ្លាម ធ្វើភ្លាមជូន"

const FAVICON = `${import.meta.env.BASE_URL}favicon.svg`

// Filled in by the deploy workflow; "" on local builds, which then skip the address-based tags.
const SITE_URL = __SITE_URL__

// The business as structured data, for Google and AI tools. `<` is escaped so no text in
// links.json can close the script tag.
function jsonLd(): string | null {
  if (!seed) return null
  try {
    return JSON.stringify(buildJsonLd(seed, SITE_URL)).replace(/</g, "\\u003c")
  } catch {
    // A links.json of the wrong shape: the page itself shows the error.
    return null
  }
}
const JSON_LD = jsonLd()

// Set the theme before first paint. Light unless the visitor chose the dark one.
const THEME_SCRIPT = `(function () {
  var t = null
  try { t = localStorage.getItem("theme") } catch (e) {}
  document.documentElement.classList.toggle("dark", t === "dark")
})()`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "theme-color", content: "#faf7ee" },
      { property: "og:locale", content: "km_KH" },
      ...(seed ? [{ property: "og:site_name", content: tr(seed.name, "en") }] : []),
      ...(SITE_URL ? [{ property: "og:url", content: SITE_URL }] : []),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: FAVICON },
      ...(SITE_URL ? [{ rel: "canonical", href: SITE_URL }] : []),
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    ],
    scripts: [
      { children: THEME_SCRIPT },
      ...(JSON_LD ? [{ type: "application/ld+json", children: JSON_LD }] : []),
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => (
    <p className="p-8 text-center">
      Page not found. <a href={import.meta.env.BASE_URL}>Go to the links</a>
    </p>
  ),
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    // The theme script and the language switch change <html> outside React.
    <html lang="km" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <noscript>
          <p className="rounded-xl border border-border-strong p-6">
            This page needs JavaScript to show its links. / ទំព័រនេះត្រូវការ JavaScript ដើម្បីបង្ហាញតំណភ្ជាប់។
          </p>
        </noscript>
        <Scripts />
      </body>
    </html>
  )
}
