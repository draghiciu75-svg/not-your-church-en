# Content Editing Guide — Not Your Church (English Edition)

Edit or add content in **two simple ways** without touching site code or running a build:

---

## Method 1 (Easiest): Admin Studio in Your Browser

Open the live content studio:
`https://not-your-church-org.github.io/not-your-church-en/daily/?admin=1`
*(or on the homepage: `https://not-your-church-org.github.io/not-your-church-en/?admin=1`)*

### What you can manage visually:
- **Daily Reflections** — add new reflections, click **Edit** on any existing post (including picking from the 19 local editorial photos), or **Delete**.
- **Edit Page Texts** — choose any section (Hero, How it works, About, Daily, Beliefs, FAQ 1–6, Contact, Newsletter, Footer), update the copy, and save live (or click **Reset to original**).

### Connect 1-click GitHub publishing (60-second setup):
1. Open https://github.com/settings/personal-access-tokens/new
2. Under **Repository access**, select **Only select repositories** → `not-your-church-en`.
3. Under **Permissions → Contents**, select **Read and write** and click **Generate token**.
4. Copy the token (`github_pat_...`), paste it into Admin Studio, and click **Unlock Admin**.
5. Every save commits directly to `content/daily-posts.json` or `content/site-text.json` and goes live via GitHub Pages in ~1 minute.

*(Without a token, edits save locally for instant preview and can be downloaded via **Download daily-posts.json** / **Download site-text.json**.)*

---

## Method 2: Edit Directly on GitHub (No Token, No Build)

- **Daily reflections:** https://github.com/not-your-church-org/not-your-church-en/edit/main/content/daily-posts.json
- **Page text overrides:** https://github.com/not-your-church-org/not-your-church-en/edit/main/content/site-text.json

Available photo names for the optional `"image"` field in `daily-posts.json`:
`bible`, `books`, `coffee`, `community`, `field`, `forest`, `friends`, `healing`, `journal`, `library`, `morning`, `mountain`, `ocean`, `podcast`, `rain`, `stars`, `study`, `sunrise`, `talk`.

After clicking **Commit changes**, GitHub Actions runs `node scripts/check-site.mjs` and deploys automatically.
