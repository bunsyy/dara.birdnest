import { defineConfig } from "vitest/config"

// Separate from vite.config.ts: the TanStack Start plugin does not run under Vitest.
export default defineConfig({
  resolve: { tsconfigPaths: true },
})
