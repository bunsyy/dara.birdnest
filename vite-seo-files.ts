import { readFileSync } from "node:fs"

import type { Plugin } from "vite"

import type { Data } from "./src/features/links/links.ts"
import { buildLlmsTxt, buildRobotsTxt, buildSitemapXml } from "./src/features/links/seo.ts"

// Writes llms.txt, and robots.txt and sitemap.xml when the site's address is known, next to
// index.html in dist/client. They are made from public/links.json at build time. A links.json
// that cannot be read just means no files, never a failed build.
export function seoFiles(siteUrl: string): Plugin {
  return {
    name: "seo-files",
    apply: "build",
    generateBundle() {
      // The server build runs this too; its files would never be served.
      if (this.environment.name !== "client") return
      let data: Data
      try {
        data = JSON.parse(readFileSync("public/links.json", "utf8")) as Data
      } catch {
        return
      }
      try {
        const emit = (fileName: string, source: string) =>
          this.emitFile({ type: "asset", fileName, source })
        emit("llms.txt", buildLlmsTxt(data, siteUrl))
        emit("robots.txt", buildRobotsTxt(siteUrl))
        if (siteUrl)
          emit("sitemap.xml", buildSitemapXml(siteUrl, new Date().toISOString().slice(0, 10)))
      } catch {
        // A links.json of the wrong shape: the page itself shows the error.
      }
    },
  }
}
