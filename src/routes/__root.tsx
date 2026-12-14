import type { ReactNode } from "react"

import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router"

import appCss from "../styles.css?url"

// Chat apps and search engines read these without running scripts. Edit them here.
const TITLE = "Your Name: all my links"
const DESCRIPTION = "Web developer and writer. Everything I publish is linked below."

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='oklch(0.154 0.004 264.45)'/%3E%3C/svg%3E"

// Set the theme before first paint: saved choice, else the device setting.
const THEME_SCRIPT = `(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) {}
  if (t !== "light" && t !== "dark")
    t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.classList.toggle("dark", t === "dark");
})();`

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
      { name: "theme-color", content: "#eef0f3" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: FAVICON },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    ],
    scripts: [{ children: THEME_SCRIPT }],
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
    <html lang="en" suppressHydrationWarning>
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
