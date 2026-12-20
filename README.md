# ALTUS website concept

Source of the redesign concept published at https://altus-koncept.vercel.app.
This branch is independent of `main` (the BlueGrid site) and shares no history with it.

- `src/build.mjs`: generates the nine static pages, `sitemap.xml` and `robots.txt`
- `src/site.css`, `src/site.js`, `src/gl.js`: readable styles, scroll choreography, the chat launcher and the WebGL ribbon
- `dist/`: minified copies of those three files, used by the deployment
- `media/intro.mp4`: the 3D logo film played as the intro; `media/og.jpg`: the share image
- `build.sh`: builds the site into `./public` (`VER=<version> sh build.sh public`)
- `vercel.json`: clean URLs, permanent redirects from the old WordPress addresses (`/digital-marketing`, `/pricing`, `/about`, ...) to the new pages, and a `noindex` header for the concept

## Build settings

| Variable | Default | Purpose |
|---|---|---|
| `SITE` | `https://altus.al` | canonical URLs, structured data and sitemap |
| `ORIGIN` | same as `SITE` | absolute address of the share image |
| `INDEX` | unset | set to `1` only on the real domain, to let search engines index the pages |

## Before replacing altus.al

1. Build with `INDEX=1` and remove the `X-Robots-Tag` header from `vercel.json`.
2. Keep the pages this concept links to on the current site: booking (`/book-consultation/`), website scanner (`/scanner/`), the legal pages (`/legal/...`) and the English site (`/en/`).
3. Keep the redirects, then submit `https://altus.al/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

The chat launcher loads the HighLevel widget already connected on altus.al (widget `6aa2e576aabe9abc84feda61`) only when a visitor opens it. It uses the same element id as the `altus-core` plugin, so the two never appear twice.

## English version

`src/i18n.mjs` builds `/en/...` from the Albanian pages using `src/i18n/en.json`
(Albanian phrase -> English). Legal pages use `src/legal/*.en.html`. The build prints
`i18n: N phrases without an English version` when new Albanian text has no entry;
set `I18N_MISSING=/path/file.json` to list them. Old WordPress `/en/...` paths redirect
to the matching English pages in `vercel.json`.

## altus.al (live)

`wordpress/altus-site.php` is a WordPress must-use plugin. It serves the pages built with
`LIVE=1 INDEX=1 SITE=https://altus.al ORIGIN=https://altus.al` from `../altus-site` (outside the
web root; assets in `httpdocs/assets`) and keeps WordPress for the lead form (nonce injected),
scanner, HighLevel chat, CRM, emails, consent panel, GTM, Google Ads, Site Kit and Metricool tags.
`ALTUS_SITE_MODE`: `off` (old site), `preview` (only browsers that opened `/?altus_site_preview=1`),
`on` (everyone). Rollback: set `off` or delete the file. Pages live in `wp-content/altus-site/*.html.php` (guarded), assets in `httpdocs/assets/`.
