# Link page on GitHub Pages

A link-in-bio page that runs entirely on GitHub. No server, no database, no build step.

## Set up (about 3 minutes)

1. Create a new public repository. Name it `USERNAME.github.io` for the address `https://USERNAME.github.io`. Any other name gives `https://USERNAME.github.io/REPO`.
2. Upload `index.html`, `links.json` and your photo (optional) to the repository root.
3. Go to **Settings → Pages**. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.
4. Wait a minute, then open the address shown at the top of the Pages settings.

## Edit your links

Open `links.json` on GitHub, click the pencil icon, change it, and commit. The page updates in about a minute. This also works in the GitHub mobile app.

| Field | What it does |
|---|---|
| `name`, `bio` | The heading and the line under it |
| `avatar` | Path to a photo in the repo, such as `me.jpg`. Leave empty for none |
| `links[]` | The main rows, in file order. Needs `title` and `url`. Optional: `note`, `icon`, `primary` |
| `primary` | `true` on one link fills it with the accent colour. Use it once |
| `socials[]` | The row at the bottom. Needs `label` and `url`. Optional: `icon` |
| `icon` | One of `github`, `linkedin`, `telegram`, `facebook`, `instagram`, `youtube`, `x`, `tiktok`, `whatsapp`, `gmail`. Drawn in the brand's own colour |

Write link titles as an action and its object: "Book a call", "Read my latest article". Allowed link types are `https:`, `http:`, `mailto:` and `tel:`; anything else is skipped.

If the page shows an error after an edit, look for a missing comma or quote in `links.json`.

## Share previews

Search engines and chat apps don't run scripts, so they read the `<title>` and the `og:` lines at the top of `index.html`. Change "Your Name" and the description there once. To add a preview picture, put a 1200×630 image in the repo and add `<meta property="og:image" content="https://USERNAME.github.io/share.jpg">`.

## Custom domain (optional)

Add a file named `CNAME` containing your domain, such as `links.example.com`, and add a DNS CNAME record pointing to `USERNAME.github.io`. Then turn on **Enforce HTTPS** in Settings → Pages.

## Limits

- GitHub Pages is static, so there are no click counts. Add a privacy-friendly analytics script to `index.html` if you need them.
- The links load from `links.json` with a script, so the page shows only a short notice if JavaScript is off.
- The page is light only, with one accent colour (cobalt) and the Red Hat font pair, plus Noto Sans Khmer for Khmer text.

Icons are from [Simple Icons](https://simpleicons.org) (CC0).
