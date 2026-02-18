# Alexandria Backend

Node.js backend za **Alexandria** app. Servira katalog za:

---

## Git i Render (laniranje)

### 1. Guranje na Git

- Repo može biti **samo** ova mapa (korijenski = `Alexandria Backend`) ili parent repo (npr. `SeDiOs`) u kojem je ova mapa podmapa.
- U mapi backenda:
  ```bash
  git init
  git add .
  git commit -m "Alexandria Backend – katalog API"
  git remote add origin <tvoj-repo-url>
  git push -u origin main
  ```

### 2. Lansiranje na Render

1. Idi na [render.com](https://render.com), registracija / prijava.
2. **New → Web Service** (ili **New → Blueprint** ako koristiš `render.yaml`).
3. Poveži GitHub/GitLab repo.
4. Ako je repo **samo** Alexandria Backend (korijenski = ova mapa):
   - **Root Directory** ostavi prazan.
5. Ako je repo **parent** (npr. SeDiOs s podmapom Alexandria Backend):
   - **Root Directory**: `Alexandria Backend` (ili relativni put do ove mape).
6. Render prepoznaje Node.js iz `package.json`. Build: `npm install`, Start: `npm start`.
7. **Environment**: Render automatski postavlja `PORT`; aplikacija ga koristi (`process.env.PORT || 3848`).
8. Spremi – Render builda i pokreće servis. Dobit ćeš URL tipa `https://alexandria-backend.onrender.com`.
9. U **Alexandria** app: Postavke → Status spajanja → Alexandria backend → upiši taj URL (npr. `https://alexandria-backend.onrender.com`).

**Health check**: Render može koristiti **Path**: `/health` za provjeru života servisa (opcionalno u Settings servisa).

---

## Što backend servira

- **Teme** – Island ikone, preuzimanje tema
- **Jezici** – jezični paketi (hr, en, de, …)
- **Fontovi** – dodatni fontovi
- **Swift** – verzija DSL-a, osnovne i dodatne Swift biblioteke
- **Dodatni jezici** – jezični paketi s backenda
- **Dodatne Swift biblioteke** – libovi za appove
- **Sigurnosne zakrpe** – popis i preuzimanje zakrpi
- **Update** – updateovi ugrađenih aplikacija: VPN, Security Agent, Network Data Traffic, Dev Tools

## Pokretanje

```bash
npm install
npm start
```

Server sluša na **portu 3848** (ili `PORT` iz okoline). Alexandria app u Postavkama postavi **Alexandria backend** URL: `http://localhost:3848`.

## API

### GET /api/alexandria/catalog

Vraća cijeli katalog u jednom odgovoru:

| Polje             | Opis |
|-------------------|------|
| `themes`          | Teme (id, name, description, downloadURL, version, iconOverrides) |
| `languages`        | Jezici (id, name, locale, description, downloadURL, version) |
| `plugins`          | Plug-ini |
| `fonts`            | Fontovi (id, name, description, downloadURL, version) |
| `swift`            | Objekt: version, dslVersion, libraries, additionalLibraries |
| `securityPatches`  | Sigurnosne zakrpe (id, name, description, downloadURL, version, severity, publishedAt) |
| `appUpdates`       | Updateovi ugrađenih appova (VPN, Security Agent, Network Data Traffic, Dev Tools) |

### GET /health

Zdravstvena provjera (`{ "ok": true }`). Render ga može koristiti za health check.

### GET /

Info o servisu i linkovi na catalog i health (JSON).

## Podatci

JSON datoteke u mapi **data/**:

- `themes.json` – teme
- `languages.json` – jezici
- `plugins.json` – plug-ini
- `fonts.json` – fontovi
- `swift.json` – Swift verzija i biblioteke
- `securityPatches.json` – sigurnosne zakrpe
- `appUpdates.json` – updateovi ugrađenih aplikacija (VPN, Security Agent, Network Data Traffic, Dev Tools)

Za preuzimanje stavki postavi **downloadURL** na puni URL (npr. na isti server ili CDN). Ako je `downloadURL` null, Alexandria može koristiti samo metadata (npr. teme s `iconOverrides` iz kataloga bez zipa).

---

## Teme – paket za preuzimanje (pozadina, boje, ikone)

Tema se skida kao **zip** u kojem je sve u jednoj datoteci **theme.json** (pozadina, boje, ikone Islanda). Opcionalno: **preview.png** / **preview.mp4** da se u Marketu vidi kako tema izgleda.

- Format paketa: [docs/THEME-PACKAGE-FORMAT.md](docs/THEME-PACKAGE-FORMAT.md)
- Primjer: `public/downloads/themes/custom-dark/` sadrži `theme.json` (blob pozadina, boje, iconOverrides).

**Kreiranje zipa za temu**

```bash
cd public/downloads/themes
zip -r custom-dark.zip custom-dark/
```

U katalogu (`data/themes.json`) tema može imati:

- **downloadURL** – URL zipa (npr. `/downloads/themes/custom-dark.zip`; server dodaje base URL).
- **previewImageURL** – slika pregleda (npr. `/downloads/themes/custom-dark/preview.png`).
- **previewVideoURL** – video pregled (opcionalno).
