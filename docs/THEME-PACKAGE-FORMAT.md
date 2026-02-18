# Format paketa teme (preuzimanje)

Tema se preuzima kao **zip** koji sadrži definiciju teme i opcionalno sliku/video pregleda.

## Sadržaj zipa

```
my-theme.zip
├── theme.json      (obavezno) – definicija teme (pozadina, boje, ikone)
├── preview.png     (opcionalno) – slika kako tema izgleda (npr. screenshot)
├── preview.jpg     (opcionalno) – alternativa za preview
├── preview.mp4     (opcionalno) – kratki video pregled
└── background.png  (opcionalno) – slika pozadine ako je background.type = "image"
```

## theme.json

Jedna datoteka u kojoj je **sve** za temu: pozadina, boje, ikone Islanda.

```json
{
  "id": "my-theme",
  "name": "Moja tema",
  "version": "1.0",
  "iconOverrides": {
    "settings": "gearshape.fill",
    "appLibrary": "square.grid.2x2",
    "newTab": "plus.circle.fill",
    "favorites": "star.fill",
    "search": "magnifyingglass",
    "back": "chevron.backward",
    "forward": "chevron.forward",
    "globe": "globe",
    "home": "house.fill",
    "reload": "arrow.clockwise",
    "devMode": "hammer.fill"
  },
  "colors": {
    "accentHex": "ff5c00",
    "barFillHex": "ffffff",
    "primaryTextHex": null,
    "secondaryTextHex": null
  },
  "background": {
    "type": "blob",
    "blobColors": ["ff5c00", "e63333", "ff8c1a", "f24d26"]
  }
}
```

### Polja u theme.json

| Polje | Obavezno | Opis |
|-------|----------|------|
| `id` | da | Jedinstveni id teme (npr. `custom-dark`) |
| `name` | da | Prikazno ime (npr. "Custom Dark") |
| `version` | ne | Verzija (npr. "1.0") |
| `iconOverrides` | ne | Mapiranje Island ključeva na SF Symbol nazive |
| `colors` | ne | Boje sučelja |
| `colors.accentHex` | ne | Boja naglaska (hex bez #) |
| `colors.barFillHex` | ne | Boja ispune bara (Island, tab bar) |
| `colors.primaryTextHex` | ne | Boja glavnog teksta (null = sustavski) |
| `colors.secondaryTextHex` | ne | Boja sekundarnog teksta (null = sustavski) |
| `background` | ne | Definicija pozadine |
| `background.type` | da (ako postoji background) | `"blob"` \| `"color"` \| `"image"` \| `"gradient"` |
| `background.blobColors` | ne | Za type blob: hex boje za blobove (npr. 4 boje) |
| `background.colorHex` | ne | Za type color: jedna hex boja |
| `background.imagePath` | ne | Za type image: putanja u zipu (npr. `"background.png"`) |
| `background.gradientStops` | ne | Za type gradient: niz `[{ "hex": "ff5c00", "position": 0 }, ...]` |

### Preview (slika / video)

- **preview.png** ili **preview.jpg** – prikazuje se u katalogu (Market) da korisnik vidi kako tema izgleda.
- **preview.mp4** – opcionalno; kratki video pregled.
- U katalogu (API) tema može imati i **previewImageURL** / **previewVideoURL** ako su hostani negdje drugdje (npr. CDN).
