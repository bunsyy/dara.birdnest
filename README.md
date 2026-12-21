# Link page on GitHub Pages

A link-in-bio page in English, Khmer and Chinese, with a light and dark theme. It runs entirely on GitHub: no server, no database. It follows the [KevinStarter](https://github.com/OpenK3vin/KevinStarter) setup (TanStack Start, React, Tailwind CSS, shadcn/ui), prerendered to static files by a GitHub Actions workflow.

## Set up (about 5 minutes)

1. Create a public repository. Named `USERNAME.github.io` it gets the address `https://USERNAME.github.io`; any other name gives `https://USERNAME.github.io/REPO`.
2. Run `pnpm install`, then push all the files, including `pnpm-lock.yaml`, to the `main` branch.
3. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to finish (run it by hand if it hasn't started), then open the address shown in the Pages settings.

## Work on it locally

Needs Node 22.12 or newer and pnpm.

- `pnpm dev` starts a local server that reloads as you edit.
- `pnpm build` renders the page into `dist/client/`, with `llms.txt` beside it; `pnpm preview` serves that build.
- `pnpm typecheck`, `pnpm test` and `pnpm format` check types, run the tests and apply Prettier.
- Add a shadcn/ui component with `pnpm dlx shadcn@latest add <name>`. It lands in `src/components/ui/`.

## Check which version is live

The footer, always at the bottom of the screen, shows `© year`, the page name from `links.json` and "All rights reserved", then a version such as `v12`. It should match the newest green run in the **Actions** tab, titled `Deploy v12`. The number is the workflow's run number, so it goes up by itself. Local builds show `dev`. If the page shows an older number, wait for the run to finish, then reload; GitHub Pages can be cached for about 10 minutes.

## Edit your links

Open `public/links.json` on GitHub, click the pencil icon, change it, and commit. The page updates in about a minute. This also works in the GitHub mobile app.

| Field         | What it does                                                                                                                                                                                                                                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `defaultLang` | `"en"`, `"km"` or `"zh"`: the language for visitors who haven't chosen one                                                                                                                                                                                                                                                                       |
| `name`, `bio` | The heading and the line under it                                                                                                                                                                                                                                                                                                                |
| `avatar`      | Path to a logo or photo in `public/`, such as `logo.svg` for `public/logo.svg`. It is shown whole, not cropped. Leave empty for none                                                                                                                                                                                                             |
| `location`    | The shop on the location card: `address`, `lat`, `lng`, `googleMapsUrl`. See [Shop location card](#shop-location-card)                                                                                                                                                                                                                           |
| `links[]`     | The main rows, in file order. Each entry is one row, or a group of rows under one `heading`. A row needs `title` and `url`. Optional: `note`, `icon`, `primary`, `inline`, `telegram`                                                                                                                                                            |
| `primary`     | `true` fills a link with the accent colour, as a one-line pill. Use it for the main action, or on two when both matter. Neighbouring `primary` phone rows (`tel:` and `https://t.me/` links) share one card: the first is the main number, labelled as such, and dials on tap, the others open up under a toggle bar                             |
| `inline`      | `true` gives a row the same pill and one-line look without the fill, for a quieter button under a primary one                                                                                                                                                                                                                                    |
| `heading`     | A small label above a group, such as "Call to order" above two phone numbers. A group is `{ "heading": …, "items": [ …rows ] }`, see [Group rows under a heading](#group-rows-under-a-heading)                                                                                                                                                   |
| `telegram`    | For a phone row whose number is also on Telegram: a `https://t.me/…` link, such as `https://t.me/Seakkhim`. The row still dials on a tap and gets a small button labelled Telegram. Every `tel:` row with a number as its `note` also gets a copy button. Prefer a username link: a number link only works if that person can be found by number |
| `socials[]`   | Cards under the links, one per account, in the same style. Needs `title` and `url` (the older name `label` also works). Optional: `icon`, `note` (a smaller second line, such as the account name)                                                                                                                                               |
| `icon`        | One of `github`, `linkedin`, `telegram`, `facebook`, `instagram`, `youtube`, `x`, `tiktok`, `whatsapp`, `gmail`, `messenger`, `phone`, `cart`, `location`, `navigation`, `send`, `chevron`, `chevron-down`, `check`, `copy`                                                                                                                      |

Allowed link types are `https:`, `http:`, `mailto:` and `tel:`; anything else is skipped. If the page shows an error after an edit, look for a missing comma or quote in `links.json`.

## Group rows under a heading

Put the rows that belong together in `items`, and give the group a `heading`. The heading is shown once, above the first row. Like any text, it can be one entry per language. A row that needs no heading stays a plain entry of `links`, next to the groups:

```json
"links": [
  {
    "heading": { "en": "Call to order", "km": "ទូរស័ព្ទកម្មង់", "zh": "電話訂購" },
    "items": [
      { "title": "Metfone", "note": "097 736 1585", "icon": "phone", "url": "tel:+855977361585", "primary": true },
      { "title": "Smart", "note": "096 828 8646", "icon": "phone", "url": "tel:+855968288646", "primary": true }
    ]
  },
  { "title": "Website", "url": "https://example.com" }
]
```

A phone row with `"primary": false` that comes right after a primary one stays in the same card, under the toggle, on a slightly lighter teal. A `"primary": false` phone row with no primary row before it is an ordinary card.

Files from before groups still work: a row with its own `heading` starts a group, and the rows after it, up to the next heading, belong to it.

## Shop location card

The last card under the social accounts shows the shop's address. Tap it and it opens a Google Map with a **Directions** button, and the page scrolls to show them. The map is requested only when a visitor opens the card, so the page loads as fast as before. In the dark theme the map is tinted to fit.

Its address and position are the `location` block in `public/links.json`:

```json
"location": {
  "address": { "en": "Street 000, Phnom Penh", "km": "ផ្លូវលេខ ០០០ ភ្នំពេញ", "zh": "金边，000 号街" },
  "lat": 11.5564,
  "lng": 104.9282,
  "googleMapsUrl": "https://www.google.com/maps?q=11.5564,104.9282"
}
```

Replace the placeholders with the shop's own. In Google Maps, press and hold the shop's pin to copy the coordinates (`lat` comes first), and use Share > Copy link for the URL. `lat` and `lng` are numbers without quotes; if either is missing or wrong, the card is hidden. Without `googleMapsUrl`, **Directions** opens the coordinates. The title and the button text are in `UI` in `src/features/links/i18n.ts`. The Khmer and Chinese are drafts for a speaker of each to check.

## Three languages

Any text field (`name`, `bio`, `title`, `note`, `label`, `address`) can be plain text or one entry per language:

```json
"title": { "en": "Visit my website", "km": "ចូលមើលគេហទំព័ររបស់ខ្ញុំ", "zh": "訪問我的網站" }
```

Plain text shows in both languages. If one language is missing, the English text is used. The Khmer and Chinese (Traditional) in the template are drafts; have a speaker of each check them before you publish.

The visitor picks a language from the dropdown at the top left (ខ្មែរ, English, 中文, each with its flag), and the choice is remembered on their device. Without a choice, a phone set to Khmer or Chinese opens in that language; everyone else gets `defaultLang`. To send someone straight to a language, share the link with `?lang=km` (or `en`, `zh`) on the end.

## Colours and theme

The page opens light: cream, with teal `#114c5d` text and the gold logo. The moon/sun button switches to a deep teal-black version and remembers the choice. The browser tab icon is `public/favicon.svg`; the logo is `public/swiftlet-nest-logo.svg`.

## Share previews

Search engines and chat apps don't run scripts, so they read the title and description at the top of `src/routes/__root.tsx` (English only). To add a preview picture, put a 1200×630 image in `public/` and add `{ property: "og:image", content: "https://USERNAME.github.io/share.jpg" }` to `meta` in that file.

## Search engines and AI tools

The links, numbers and address from `public/links.json` are written into the prerendered HTML, so a crawler that doesn't run scripts still reads them. The build adds:

- **Structured data** (schema.org `LocalBusiness`, in the page head): name, bio, phone numbers, address, coordinates and social accounts, all taken from `links.json`. Change the country code at the top of `src/features/links/seo.ts` if the shop moves.
- **A canonical link and `og:url`**, and when the deploy workflow knows the address (`SITE_URL`, filled in from the Pages settings): `sitemap.xml`, `robots.txt` and `llms.txt` (a plain-text summary for AI tools) in `dist/client/`. A local build has no address, so it only writes `llms.txt` and `robots.txt` without a sitemap.

To get listed faster, add the site in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), submit `sitemap.xml`, and use "Request indexing". `robots.txt` only counts at the root of a domain (`USERNAME.github.io` or a custom domain), not under `/REPO/`; without it, crawlers already treat the page as open. A Google Business Profile with the same name, phone and address is what puts a shop on Google Maps.

The page has one address, in Khmer first. The English and Chinese versions are shown after the page loads, so search engines index the Khmer text.

## Custom domain (optional)

Set your domain, such as `links.example.com`, under **Settings → Pages → Custom domain**, and add a DNS CNAME record pointing to `USERNAME.github.io`. Then turn on **Enforce HTTPS** in Settings → Pages.

## Limits

- GitHub Pages is static, so there are no click counts. Add a privacy-friendly analytics script to `scripts` in `src/routes/__root.tsx` if you need them.
- The links are in the prerendered HTML, so crawlers can read them, but the page is only interactive with JavaScript, and shows a short notice if it is off.
- Fonts are Red Hat Display and Red Hat Text, with Noto Sans Khmer for Khmer and Noto Sans TC (Traditional Chinese) for Chinese text, loaded from Google Fonts.

Brand icons are from [Simple Icons](https://simpleicons.org) (CC0); phone, cart, location, navigation, send, chevron and check are from [Lucide](https://lucide.dev) (ISC).
