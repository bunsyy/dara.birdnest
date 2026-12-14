/**
 * Writes codebase-map.txt: every function in the inline script of index.html
 * (and in scripts/**), with its parameters and file, for AI tools.
 *
 * Why the copy: the `codebase-map` tool reads only .ts and .js files, and the
 * page's script sits inside an HTML file and inside an IIFE, so it is copied
 * out and unwrapped into a temporary folder first.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const tmp = mkdtempSync(join(tmpdir(), "codebase-map-"));

/** Inline <script> blocks only, with the wrapping (function () { ... })(); removed. */
function inlineScript(html: string): string {
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)];
  return blocks
    .map((m) =>
      m[1].replace(/^\s*\(function\s*\(\)\s*\{/, "").replace(/\}\)\(\);\s*$/, ""),
    )
    .join("\n");
}

/** Every .ts, .js and .mjs file under scripts/. */
function scriptFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? scriptFiles(p) : /\.(ts|js|mjs)$/.test(e.name) ? [p] : [];
  });
}

try {
  writeFileSync(join(tmp, "index.inline.js"), inlineScript(readFileSync(join(root, "index.html"), "utf8")));
  for (const f of scriptFiles(join(root, "scripts"))) {
    writeFileSync(join(tmp, f.slice(root.length + 1).replace(/[\\/]/g, "__")), readFileSync(f));
  }

  const bin = join(root, "node_modules", ".bin", "codebase-map");
  const opts = { cwd: tmp, shell: process.platform === "win32" } as const;
  execFileSync(bin, ["scan"], { ...opts, stdio: "ignore" });
  const map = execFileSync(bin, ["format", "--format", "dsl"], { ...opts, encoding: "utf8" });

  writeFileSync(
    join(root, "codebase-map.txt"),
    `# Code map: names only, no line numbers. Regenerate with: pnpm codebase:map\n` +
      `# index.inline.js = the inline script of index.html; scripts__* = files under scripts/\n\n${map}`,
  );
  console.log("Wrote codebase-map.txt");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
