import { tanstackStart } from "@tanstack/react-start/plugin/vite"

import tailwindcss from "@tailwindcss/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig } from "vite"

import { seoFiles } from "./vite-seo-files.ts"

// The public address, such as https://USERNAME.github.io/REPO/. The deploy workflow sets it.
// Empty on local builds, which then leave out the canonical link and the sitemap.
const siteUrl = process.env.SITE_URL ? process.env.SITE_URL.replace(/\/*$/, "/") : ""

export default defineConfig({
  // GitHub Pages serves a project site from /REPO/; the deploy workflow passes that in.
  base: `${process.env.BASE_PATH ?? ""}/`,
  resolve: { tsconfigPaths: true },
  // Set by the deploy workflow; local builds show "dev".
  define: {
    __APP_VERSION__: JSON.stringify(process.env.APP_VERSION || "dev"),
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [
    tailwindcss(),
    // No server in production: the page is rendered to HTML at build time.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false }, pages: [{ path: "/" }] }),
    viteReact(),
    seoFiles(siteUrl),
  ],
})
