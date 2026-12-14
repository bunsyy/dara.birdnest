import { tanstackStart } from "@tanstack/react-start/plugin/vite"

import tailwindcss from "@tailwindcss/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  // GitHub Pages serves a project site from /REPO/; the deploy workflow passes that in.
  base: `${process.env.BASE_PATH ?? ""}/`,
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    // No server in production: the page is rendered to HTML at build time.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false }, pages: [{ path: "/" }] }),
    viteReact(),
  ],
})
