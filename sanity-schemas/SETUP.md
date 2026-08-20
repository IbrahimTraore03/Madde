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

Kopiera alla sex filerna från den här mappen in i Studio-projektets `schemaTypes/`-mapp:
- `siteSettings.js` — logga, hero-text, om oss, vision, kontaktuppgifter, sociala länkar
- `event.js` — kommande event (styr nedräkningen och kalendern)
- `lecture.js` — eventmaterial (Lectures / Workshops / Guest industry experts)
- `teamMember.js` — teamet på kontaktsidan
- `partner.js` — samarbetspartners på om oss-sidan
- `faq.js` — vanliga frågor

Öppna sedan `schemaTypes/index.ts` (eller `index.js`) i Studio-mappen och ersätt innehållet med:

```js
import siteSettings from "./siteSettings";
import event from "./event";
import lecture from "./lecture";
import teamMember from "./teamMember";
import partner from "./partner";
import faq from "./faq";

export const schemaTypes = [siteSettings, event, lecture, teamMember, partner, faq];
```

## 3. Testa Studio lokalt

```bash
npm run dev
```

Öppna http://localhost:3333 — du ska se alla sex typerna i menyn.
Skapa ETT "Site settings"-dokument och fyll i det (ladda upp loggan där).
Lägg sedan in team, partners och FAQ-frågor som egna dokument.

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
