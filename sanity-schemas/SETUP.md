# Sanity-uppsättning – steg för steg

Så här kopplas adminpanelen (Sanity Studio) till hemsidan. Görs EN gång.
Kräver: ett gratis konto på https://www.sanity.io och Node.js installerat.

## 1. Skapa Sanity-projektet

Öppna en terminal och kör:

```bash
npm create sanity@latest
```

Följ guiden:
- Logga in / skapa konto (Google-inloggning fungerar)
- Project name: `Aqtiers`
- Dataset: `production` (default)
- Template: **Clean project with no predefined schema types**
- Package manager: npm

Guiden skapar en ny mapp (t.ex. `aqtiers/`) — det är själva adminpanelen (Studio).

## 2. Lägg in våra scheman

Kopiera de tre filerna från den här mappen in i Studio-projektets `schemaTypes/`-mapp:
- `siteSettings.js`
- `event.js`
- `lecture.js`

Öppna sedan `schemaTypes/index.ts` (eller `index.js`) i Studio-mappen och ersätt innehållet med:

```js
import siteSettings from "./siteSettings";
import event from "./event";
import lecture from "./lecture";

export const schemaTypes = [siteSettings, event, lecture];
```

## 3. Testa Studio lokalt

```bash
npm run dev
```

Öppna http://localhost:3333 — du ska se "Site settings", "Event" och "Lecture"
i menyn. Skapa ETT "Site settings"-dokument och fyll i det som finns.

## 4. Publicera Studio så alla i Aqtiers kan logga in

```bash
npx sanity deploy
```

Välj ett namn, t.ex. `aqtiers` → adminpanelen blir tillgänglig på
https://aqtiers.sanity.studio — det är den länken redaktörerna använder.

Bjud in fler redaktörer: https://www.sanity.io/manage → projektet →
Members → Invite (gratis upp till 3 användare inkl. dig).

## 5. Koppla hemsidan till projektet

1. Hitta projektets ID: https://www.sanity.io/manage → projektet → project id
   (ser ut ungefär som `ab12cd34`)
2. Öppna hemsidans `js/cms.js` och byt `PASTE_SANITY_PROJECT_ID_HERE`
   mot projekt-ID:t
3. Tillåt hemsidan att hämta data: https://www.sanity.io/manage → projektet →
   API → CORS origins → Add origin:
   - `http://localhost:8931` (för lokal testning)
   - `https://aqtier.se` (när domänen finns)
   Kryssa INTE i "Allow credentials" — behövs inte.

Klart! Hemsidan hämtar nu innehåll från Sanity och ersätter platshållarna
automatiskt. Ändringar som publiceras i Studio syns på sidan inom någon minut.
