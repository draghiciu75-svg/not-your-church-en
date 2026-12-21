# Ghid de editare și adăugare conținut — Not Your Church (English Edition)

Poți modifica sau adăuga conținut în **două moduri simple**, fără să atingi codul site-ului:

---

## Metoda 1 (cea mai ușoară): Admin Studio — direct din browser

Deschide direct panoul de editare:
`https://draghiciu75-svg.github.io/not-your-church-en/daily/?admin=1`
*(sau pagina principală: `https://draghiciu75-svg.github.io/not-your-church-en/?admin=1`)*

### Ce poți face vizual din Admin Studio:
- **Daily Reflections** — adaugi reflecții noi, apeși **Edit** pe oricare din cele 6 existente (inclusiv alegi fotografia din lista de 19 poze editoriale) sau apeși **Delete**.
- **Edit Page Texts** — selectezi orice secțiune a site-ului (Hero, How it works, About, Daily, Beliefs, FAQ 1–6, Contact, Newsletter, Footer), modifici textul și salvezi direct pe site (sau revii la textul original cu **Reset to original**).

### Cum conectezi publicarea automată pe GitHub (60 de secunde):
1. Intră pe https://github.com/settings/personal-access-tokens/new
2. La **Repository access**, selectează **Only select repositories** → `not-your-church-en`.
3. La **Permissions → Contents**, selectează **Read and write** și apasă **Generate token**.
4. Copiază codul (`github_pat_...`), lipește-l în Admin Studio și apasă **Unlock Admin**.
5. De acum, orice salvezi face commit direct pe GitHub (`content/daily-posts.json` sau `content/site-text.json`) și apare live în ~1 minut.

*(Fără token poți testa modificările local și descărca `daily-posts.json` / `site-text.json` cu 1 clic.)*

---

## Metoda 2: Editare directă pe GitHub (fără token, fără build)

- **Articole Daily:** https://github.com/draghiciu75-svg/not-your-church-en/edit/main/content/daily-posts.json
- **Suprascrieri texte pagini:** https://github.com/draghiciu75-svg/not-your-church-en/edit/main/content/site-text.json

Imagini disponibile pentru câmpul `"image"` din `daily-posts.json`:
`bible`, `books`, `coffee`, `community`, `field`, `forest`, `friends`, `healing`, `journal`, `library`, `morning`, `mountain`, `ocean`, `podcast`, `rain`, `stars`, `study`, `sunrise`, `talk`.

După **Commit changes**, GitHub Actions validează automat fișierele (`node scripts/check-site.mjs`) și publică pe GitHub Pages în ~1 minut.
