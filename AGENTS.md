# Instructions for AI agents (Claude, Codex, Cursor, etc.)

Project: **Link page**, a link-in-bio page hosted on GitHub Pages. It is static: `index.html` (markup, CSS and one inline script) reads `links.json` and draws the page. No server, no database, no build step. Read `README.md` first; it is also the guide for the person who owns the page.

## Output format (always)

1. **Deliver changes as one unified-diff patch file** that applies with `git apply` from the repo root. Use `a/` and `b/` paths. Do not paste whole files unless I ask for them.
   **The file name must start with `patch`**, followed by a short description, for example `patch-add-dark-theme.patch`. If a change needs several patches, number them in apply order: `patch-1-lang.patch`, `patch-2-theme.patch`.
2. **Verify before sending.** Apply the patch to a clean copy of the files I gave you with `git apply --check`, and syntax-check the inline script of `index.html` (copy it to a `.js` file and run `node --check`) and `links.json` (`node -e "JSON.parse(require('fs').readFileSync('links.json','utf8'))"`). Never send a patch you haven't applied.
3. **State the base.** If the patch depends on another patch or on a file state, say so. If several patches are needed, name them and give the order.
4. **Keep the reply short:** what changed (a few bullets), the command to apply it, and anything I must do by hand. Say plainly what you could not test, for example how the page looks on a real phone or with Khmer fonts.
5. If something is ambiguous, ask one short question instead of guessing.
6. If a patch fails for me, assume my files differ from yours. Ask for the failing file or the output of `git status`. Don't rewrite the patch blindly.

## Commands

- `pnpm install` once, for the two dev tools behind the code map.
- `pnpm run pack` writes `link-page.xml`: the whole repo in one file, for AI tools (needs Repomix installed: `pnpm add -g repomix`). `pnpm pack` is a built-in pnpm command, so always write `pnpm run pack`.
- `pnpm codebase:map` writes `codebase-map.txt`. `pnpm codebase:compile` does the map, then the pack; if the map fails, the pack does not run.

## Code map

- `codebase-map.txt` (git-ignored) lists every function in the inline script of `index.html` and in `scripts/`, with its parameters and file. **Read it first to find where something lives, then open only the file you need** instead of reading whole files.
- It lists names, not line numbers, and it can be stale: regenerate it after you add, rename or remove a function. It is not part of a patch.

## Repomix for planning

- **Every time you plan a change**, give me the repomix command for a pack that holds only the files it needs. Put it in the same reply as the plan.
- Give it ready to run: `repomix --include "<comma-separated paths>" -o packs/<slug>.xml`. Packs go in `packs/` (git-ignored and listed in `.repomixignore`). Never overwrite `link-page.xml`; that is the full pack from `pnpm run pack`.
- Under the command give the estimated size in tokens (characters ÷ 4, or from `repomix --token-count-tree`) and one line naming what you left out on purpose.
- Always include `AGENTS.md`. Add `README.md` when behaviour changes, since it is updated in the same patch.
- `.repomixignore` still applies to `--include`: a file it matches is dropped silently. Before sending the command, check each path against it, and name the line I must comment out if one is excluded.

## Project rules

- Keep it static and dependency-free in the browser: one `index.html`, one `links.json`, no framework, no bundler, no build step. The only external requests are Google Fonts. `package.json` and `scripts/` are for AI tooling only and are never part of the deployed page.
- Every link is checked by `safe()` in the inline script: only `https:`, `http:`, `mailto:` and `tel:` are allowed. Never loosen it, and never write link text into the page with `innerHTML`; use `textContent`.
- The page must keep working when `links.json` has a mistake (it shows a short error, not a blank page) and when JavaScript is off (a short notice).
- `links.json` fields are documented in the `README.md` table. If you add or rename a field, update that table in the same patch, and keep old files working.
- `<title>` and the `og:` lines in `index.html` are read by chat apps and search engines, which don't run scripts. Keep them in step with the page.
- Icons are Simple Icons paths (CC0) drawn in the brand's own colour. Add a new icon by adding its slug, colour and path to the `ICONS` object and the slug to the README list.
- Fonts: Red Hat Display and Red Hat Text, with Noto Sans Khmer for Khmer text. Keep Khmer strings exactly as they are.
- One accent colour (cobalt). Keep text readable and the tap targets at least 44 px high on a phone.
- Match the existing style: 2-space indent, double quotes in JS and JSON, and comments that explain why.
- Keep `README.md` in step with behaviour changes. Include it in the same patch, or tell me it is out of date.

## Versioning

- There is no version number. Never add one (README, package.json, etc.) without asking.
