# Instructions for AI agents (Claude, Codex, Cursor, etc.)

Project: **Link page**, a link-in-bio page hosted on GitHub Pages. It is static: a TanStack Start app (React, Tailwind CSS v4, shadcn/ui) in `src/`, prerendered at build time, reads `public/links.json` and draws the page. No server, no database. A GitHub Actions workflow builds `dist/client/` and deploys it. Read `README.md` first; it is also the guide for the person who owns the page.

## Output format (always)

1. **Deliver changes as one unified-diff patch file** that applies with `git apply` from the repo root. Use `a/` and `b/` paths. Do not paste whole files unless I ask for them.
   **The file name must start with `patch`**, followed by a short description, for example `patch-add-dark-theme.patch`. If a change needs several patches, number them in apply order: `patch-1-lang.patch`, `patch-2-theme.patch`.
2. **Verify before sending.** Apply the patch to a clean copy of the files I gave you with `git apply --check`, then run `pnpm typecheck`, `pnpm test` and `pnpm build`, and parse `public/links.json` (`node -e "JSON.parse(require('fs').readFileSync('public/links.json','utf8'))"`). Never send a patch you haven't applied.
3. **State the base.** If the patch depends on another patch or on a file state, say so. If several patches are needed, name them and give the order.
4. **Keep the reply short:** what changed (a few bullets), the command to apply it, and anything I must do by hand. Say plainly what you could not test, for example how the page looks on a real phone or with Khmer fonts.
5. If something is ambiguous, ask one short question instead of guessing.
6. If a patch fails for me, assume my files differ from yours. Ask for the failing file or the output of `git status`. Don't rewrite the patch blindly.

## Commands

- `pnpm install` once.
- `pnpm dev` for local work, `pnpm build` to prerender, `pnpm preview` to serve the build, `pnpm typecheck`, `pnpm test`, `pnpm format`.
- `pnpm run pack` writes `link-page.xml`: the whole repo in one file, for AI tools (needs Repomix installed: `pnpm add -g repomix`). `pnpm pack` is a built-in pnpm command, so always write `pnpm run pack`.
- `pnpm codebase:map` writes `codebase-map.txt`. `pnpm codebase:compile` does the map, then the pack; if the map fails, the pack does not run.

## Code map

- `codebase-map.txt` (git-ignored) lists functions with their parameters and file. `scripts/dev/codebase-map.ts` was written for the old inline script, so check that it covers `src/` before relying on it. **Read it first to find where something lives, then open only the file you need** instead of reading whole files.
- It lists names, not line numbers, and it can be stale: regenerate it after you add, rename or remove a function. It is not part of a patch.

## Repomix for planning

- **Every time you plan a change**, give me the repomix command for a pack that holds only the files it needs. Put it in the same reply as the plan.
- Give it ready to run: `repomix --include "<comma-separated paths>" -o packs/<slug>.xml`. Packs go in `packs/` (git-ignored and listed in `.repomixignore`). Never overwrite `link-page.xml`; that is the full pack from `pnpm run pack`.
- Under the command give the estimated size in tokens (characters ÷ 4, or from `repomix --token-count-tree`) and one line naming what you left out on purpose.
- Always include `AGENTS.md`. Add `README.md` when behaviour changes, since it is updated in the same patch.
- `.repomixignore` still applies to `--include`: a file it matches is dropped silently. Before sending the command, check each path against it, and name the line I must comment out if one is excluded.

## Project rules

- Keep it static: one page, prerendered, no server functions, database or auth. Ask before adding a runtime dependency. The only external requests are Google Fonts, and the Google Maps embed, which loads only after a visitor opens the location card. `scripts/` is for AI tooling only and is never part of the deployed page.
- shadcn components live in `src/components/ui/`, copied from KevinStarter. Restyle them with `className` where they are used, not by editing them.
- Every link is checked by `safe()` in `src/features/links/links.ts`: only `https:`, `http:`, `mailto:` and `tel:` are allowed. Never loosen it, and never use `dangerouslySetInnerHTML`.
- The page must keep working when `links.json` has a mistake (it shows a short error, not a blank page) and when JavaScript is off (a short notice).
- `public/links.json` fields are documented in the `README.md` table. If you add or rename a field, update that table in the same patch, and keep old files working.
- `TITLE` and `DESCRIPTION` in `src/routes/__root.tsx` are read by chat apps and search engines, which don't run scripts. Keep them in step with the page.
- Icons follow the text colour. Brand marks are Simple Icons paths (CC0); interface icons are Lucide outlines (ISC, `stroke: true`). Add a new icon by adding its slug and path to `ICONS` in `src/features/links/icons.ts` and the slug to the README list.
- The logo (`public/swiftlet-nest-logo.svg`) is the official one: don't redraw or recolour it.
- Fonts: Red Hat Display and Red Hat Text, with Noto Sans Khmer for Khmer text. Keep Khmer strings exactly as they are.
- Brand colours: teal `#114c5d` and gold `#f5df91`, `#e8c04f`, `#d3a333`. The light look is the default, with the logo shown without a background box. Keep text readable and the tap targets at least 44 px high on a phone.
- Format with `pnpm format` (Prettier: no semicolons, double quotes, 100 columns, sorted imports). Comments explain why.
- Keep `README.md` in step with behaviour changes. Include it in the same patch, or tell me it is out of date.

## Conventions from KevinStarter

- Follow `.agents/rules/oklch-color-rules.md` (colours in `oklch()`; the `theme-color` hex is the one exception, for older phone browsers) and `.agents/rules/pull-request-style.md`.
- Page logic goes in `src/features/<name>/`, shared hooks in `src/hooks/`, helpers in `src/lib/`, routes in `src/routes/`.
- `src/routeTree.gen.ts` is generated; never edit it by hand.

## Versioning

- The version on the page is the deploy workflow's run number (`APP_VERSION`), filled in at build time. Never edit it by hand, and don't add another version number (`package.json`, etc.) without asking.
