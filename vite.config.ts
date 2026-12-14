import { tanstackStart } from "@tanstack/react-start/plugin/vite"

import tailwindcss from "@tailwindcss/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  // GitHub Pages serves a project site from /REPO/; the deploy workflow passes that in.
  base: `${process.env.BASE_PATH ?? ""}/`,
  resolve: { tsconfigPaths: true },
  // Set by the deploy workflow; local builds show "dev".
  define: { __APP_VERSION__: JSON.stringify(process.env.APP_VERSION || "dev") },
  plugins: [
    tailwindcss(),
    // No server in production: the page is rendered to HTML at build time.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false }, pages: [{ path: "/" }] }),
    viteReact(),
  ],
})
