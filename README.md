> **This site has moved.** Visitors are forwarded to [What Remains Sacred](https://draghiciu75-svg.github.io/not-your-church/). Only the pages in `redirect/` are published; to bring the old site back, set `path: "."` in `.github/workflows/ci.yml`.

# "What Remains Sacred" — English Edition

English-only static website for **"What Remains Sacred"**, founded by Constantin Daniel Ziegler (M.A. Theology) — offering Free Intro Calls (via Cal.com), Small Circles, One-on-One conversations, Daily Reflections, and seamless integration with the English companion AI app [Let’s Talk About the Soul (EN)](https://draghiciu75-svg.github.io/not-your-bible-chat-en/).

- **Live Website:** https://draghiciu75-svg.github.io/not-your-church-en/
- **Admin Studio (Live GitHub CMS):** https://draghiciu75-svg.github.io/not-your-church-en/daily/?admin=1

## Highlights
- **Pure English SEO (`8` public URLs):** clean English pages (`/`, `/how/`, `/about/`, `/daily/`, `/faq/`, `/contact/`, `/privacy.html`, `/terms.html`) with self-referencing `<link rel="canonical">`, `og:url`, and `sitemap.xml`.
- **Privacy-First & GDPR-Friendly:** 100% self-hosted `woff2` variable fonts (`Fraunces` & `Plus Jakarta Sans`) and local `WebP` editorial photography — **zero** Google Fonts requests, **zero** Unsplash requests, **zero** advertising trackers.
- **Zero-Build Content Editing:** edit or add Daily Reflections (`content/daily-posts.json`) and page text overrides (`content/site-text.json`) either visually in **Admin Studio** (`daily/?admin=1` with a GitHub Fine-Grained Token) or directly on GitHub.
- **Automated Quality Gate & Auto-Deploy (GitHub Actions):** runs `node scripts/check-site.mjs` on every push/PR (verifying `0` broken links, `0` missing `alt` attributes, `0` external font/image trackers, valid JSON content, favicon + `404.html`, and `noindex` on `investors.html`) and deploys to GitHub Pages.

## Project Structure
```text
index.html, how/, about/, daily/, faq/, contact/   English site pages
privacy.html, terms.html                           English privacy notice & terms
404.html, favicon.svg, robots.txt, sitemap.xml     Error page, icon & SEO files
content/daily-posts.json                           Daily reflections (editable via Admin Studio or GitHub)
content/site-text.json                             Optional page text overrides (editable via Admin Studio)
CONTENT-GUIDE.md                                   Step-by-step editing guide (English)
site.css, legal.css, visuals.css                   Shared stylesheets (self-hosted fonts)
site.js, visuals.js                                App wiring, GitHub Admin Studio, booking & forms
fonts/                                             Self-hosted Fraunces & Plus Jakarta Sans woff2
img/editorial/                                     Local WebP editorial photography
scripts/check-site.mjs                             Link, SEO, JSON, accessibility & privacy checker
```

## Local Verification
```bash
# Run all automated checks
node scripts/check-site.mjs

# Preview locally
python3 -m http.server 8080
```

## License
MIT — see [LICENSE](./LICENSE).
