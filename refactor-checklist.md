# Component refactor checklist

Structure changes only. The page should look and behave the same.
Paths are under `src/features/links/` unless they start with `src/`.

## Before starting

- [ ] Commit the Abyssal Teal colors
- [ ] Run the command below and attach `packs/refactor-components.xml`

```sh
repomix --include "AGENTS.md,src/routes/index.tsx,src/features/links/components/profile.tsx,src/features/links/components/top-bar.tsx,src/features/links/components/brand-icon.tsx,src/features/links/components/error-boundary.tsx,src/features/links/links.ts,src/features/links/links.test.ts,src/features/links/i18n.ts,src/hooks/use-theme.ts,src/lib/storage.ts,src/styles.css" -o packs/refactor-components.xml
```

## Patch 1: profile (`patch-1-profile.patch`)

- [ ] `links.ts`: add `visibleLinks()` and `visibleSocials()`, with tests
- [ ] `animation.ts`: move the `step()` delay helper
- [ ] `use-document-meta.ts`: page title and description
- [ ] `components/profile-header.tsx`: logo, name, bio
- [ ] `components/link-card.tsx`: one card, primary or secondary
- [ ] `components/link-list.tsx`: the list of cards
- [ ] `components/social-row.tsx`: bottom icon row
- [ ] `components/profile.tsx`: only puts the parts together

## Patch 2: top bar (`patch-2-top-bar.patch`)

- [ ] `components/language-switcher.tsx`: EN / ខ្មែរ buttons
- [ ] `components/theme-toggle.tsx`: moon and sun button
- [ ] `components/top-bar.tsx`: logo and layout only

## Patch 3: route (`patch-3-route.patch`)

- [ ] `use-language.ts`: URL, saved and browser language rules
- [ ] `use-links-data.ts`: load `links.json` and track failure
- [ ] `src/routes/index.tsx`: layout only

## Check after each patch

- [ ] `git apply --check <patch>`, then `git apply <patch>`
- [ ] `pnpm format`
- [ ] `pnpm typecheck`
- [ ] `pnpm test`
- [ ] `pnpm build`
- [ ] `node -e "JSON.parse(require('fs').readFileSync('public/links.json','utf8'))"`
- [ ] Light, dark and desktop look the same as before
- [ ] EN / ខ្មែរ and the theme button work, and both choices survive a reload
- [ ] `?lang=km` opens in Khmer
- [ ] A badly shaped `links.json` shows the error message, not a blank page
- [ ] Commit before applying the next patch

## Must not change

- Filtering of `links.json` stays inside `ErrorBoundary`
- Class names `avatar`, `lead`, `links`, `socials` (used by the animation)
- A chosen language wins over `defaultLang`
- `components/ui/`, `icons.ts`, colors, Khmer text, dependencies
