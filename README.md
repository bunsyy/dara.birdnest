# Link page on GitHub Pages

A link-in-bio page in English and Khmer, with a light and dark theme. It runs entirely on GitHub: no server, no database, no build step.

## Set up (about 3 minutes)

1. Create a public repository. Named `USERNAME.github.io` it gets the address `https://USERNAME.github.io`; any other name gives `https://USERNAME.github.io/REPO`.
2. Upload `index.html`, `links.json` and your photo (optional) to the repository root.
3. Go to **Settings → Pages**. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. Wait a minute, then open the address shown at the top of the Pages settings.

## Edit your links

Open `links.json` on GitHub, click the pencil icon, change it, and commit. The page updates in about a minute. This also works in the GitHub mobile app.

| Field | What it does |
|---|---|
| `defaultLang` | `"en"` or `"km"`: the language for visitors who haven't chosen one |
| `name`, `bio` | The heading and the line under it |
| `avatar` | Path to a photo in the repo, such as `me.jpg`. Leave empty for none |
| `links[]` | The main rows, in file order. Needs `title` and `url`. Optional: `note`, `icon`, `primary` |
| `primary` | `true` on one link fills it with the accent colour. Use it once |
| `socials[]` | The row at the bottom. Needs `label` and `url`. Optional: `icon` |
| `icon` | One of `github`, `linkedin`, `telegram`, `facebook`, `instagram`, `youtube`, `x`, `tiktok`, `whatsapp`, `gmail` |

Allowed link types are `https:`, `http:`, `mailto:` and `tel:`; anything else is skipped. If the page shows an error after an edit, look for a missing comma or quote in `links.json`.

## Two languages

Any text field (`name`, `bio`, `title`, `note`, `label`) can be plain text or one entry per language:

```json
"title": { "en": "Visit my website", "km": "ចូលមើលគេហទំព័ររបស់ខ្ញុំ" }
```

Plain text shows in both languages. If one language is missing, the English text is used. The Khmer in the template is a draft; have a Khmer speaker check it before you publish.

The visitor picks a language with the EN / ខ្មែរ buttons, and the choice is remembered on their device. Without a choice, a phone set to Khmer opens in Khmer; everyone else gets `defaultLang`. To send someone straight to Khmer, share the link with `?lang=km` on the end.

## Light and dark theme

The moon/sun button switches theme and remembers the choice. Until someone chooses, the page follows their device setting.

## Share previews

Search engines and chat apps don't run scripts, so they read the `<title>` and `og:` lines at the top of `index.html` (English only). Change "Your Name" and the description there once. To add a preview picture, put a 1200×630 image in the repo and add `<meta property="og:image" content="https://USERNAME.github.io/share.jpg">`.

## Custom domain (optional)

Add a file named `CNAME` containing your domain, such as `links.example.com`, and add a DNS CNAME record pointing to `USERNAME.github.io`. Then turn on **Enforce HTTPS** in Settings → Pages.

## Limits

- GitHub Pages is static, so there are no click counts. Add a privacy-friendly analytics script to `index.html` if you need them.
- The links load from `links.json` with a script, so the page shows only a short notice if JavaScript is off.
- Fonts are Red Hat Display and Red Hat Text, with Noto Sans Khmer for Khmer text, loaded from Google Fonts.

Icons are from [Simple Icons](https://simpleicons.org) (CC0).
