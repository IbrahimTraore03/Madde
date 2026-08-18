# Aqtiers – Hemsida

Dokumentation av projektet: vad som är byggt, beslut som tagits, och planen framåt. Uppdateras allteftersom vi bygger vidare.

## Om projektet

Hemsida för Aqtiers-communityt, byggd utifrån kravspecen i `Beskrivning av hemsida.pdf`. Ska innehålla nedräkning till nästa event, nyhetsbrevsregistrering, communitylänkar, föreläsningsmaterial, kalender, frågelåda, kontakt och om oss.

**Repo:** https://github.com/IbrahimTraore03/Madde
**Branch:** main

## Status: v1 – statisk skiss (klar, nu på engelska)

Statisk hemsida (HTML/CSS/JS), ingen backend. Formulär visar en bekräftelse men sparar ingen data ännu. Byggd med tydligt markerat platshållarinnehåll där riktig text/data saknades i kravspecen. Allt synligt innehåll är översatt till engelska (`lang="en"` på alla sidor); filnamnen bytte samtidigt till engelska.

### Designbeslut
- Bakgrundsfärg: beige `#F4F6F0`
- Textfärg: blå `#26397A` (accent/knappar: `#120C76`)
- Logga: platshållare — rund cirkel med 💰-symbol + text "[Logo goes here]", tills riktig logga finns
- Flersidig struktur med gemensam navigeringsmeny (inte en lång scroll-sida)
- Språk: engelska (svenska versionen togs bort helt, enligt beslut)

### Sidstruktur
| Fil | Innehåll |
|---|---|
| `index.html` | Home — hero, "Sign up here"-knapp, nedräkning, community-länkar, nyhetsbrevsformulär, snabblänkar |
| `lectures.html` | Lista över tidigare föreläsningar (tidigare `forelasningsmaterial.html`) |
| `calendar.html` | Månadskalender + lista över kommande events (tidigare `kalender.html`) |
| `contact.html` | Kontaktuppgifter + kontaktformulär (tidigare `kontakt.html`) |
| `questions.html` | Anonym frågelåda (tidigare `fragelada.html`) |
| `about.html` | Om Aqtiers och vision (tidigare `om-oss.html`) |
| `css/style.css` | Delad styling för alla sidor |
| `js/script.js` | Mobilmeny, nedräkningslogik, formulär-stubbar, kalenderlogik (alla strängar nu på engelska) |

### Platshållare som behöver ersättas med riktigt innehåll
- [ ] Nästa events namn och datum (`js/script.js` → `initCountdown`, variabeln `targetDate`)
- [ ] Riktig "About us"-text och vision (`about.html`)
- [ ] Kontakt: mejladress (just nu platshållare `info@aqtier.se`), ev. telefonnummer (`contact.html`)
- [ ] Länkar: Instagram, WhatsApp, SMS-anmälan (`index.html`, community-sektionen)
- [ ] Riktig logga (ersätter platshållarcirkeln i headern på alla sidor)
- [ ] Riktigt föreläsningsmaterial: titlar, datum, länkar/filer (`lectures.html`)
- [ ] Riktiga kommande events (`calendar.html` + `js/script.js` → `initCalendar`, `events`-objektet)

### Beslut som togs under byggfasen (frågor & svar)
1. **Sidstruktur:** flera sidor med gemensam meny — inte en lång scroll-sida.
2. **Saknat innehåll:** platshållartext infogas nu, ersätts senare med riktigt innehåll.
3. **Funktionalitet v1:** enbart UI/frontend — inga formulär sparar till databas ännu. Bekräftat att sidan just nu bara behöver fungera som skiss, inte vara produktionsklar.
4. **Logga:** rund cirkel med pengasymbol + platshållartext, tills riktig logga finns.

## Fas 2 – planerad utbyggnad (admin, engelska, riktig domän, e-post, automatiska mejlutskick)

### Krav från Aqtiers
- Flera personer i Aqtiers ska kunna redigera hemsidan själva (text, kontaktuppgifter, länkar, event m.m.) via en adminfunktion.
- Anonyma frågelådan ska kopplas till riktig mejl, med flera adresser: `questions@aqtier.se`, `info@aqtier.se`, `partnerships@aqtier.se` — fler ska kunna läggas till senare.
- Sidan ska bli publik, på engelska, med ett riktigt domännamn.
- Den som anmäler sig till nyhetsbrevet ska automatiskt få ett välkomstmejl.

### Beslut om hur det ska byggas
- **Vem redigerar:** flera personer i Aqtiers → kräver enkel delning, inte skräddarsydda inloggningar.
- **Byggsätt:** färdiga gratisverktyg, inte anpassad kod/egen backend.
- **Budget:** gratis-nivåer för alla verktyg. Undantag: **domännamnet kostar** (ca 100–200 kr/år) — köps av Aqtiers själva när sidan är redo att gå live, inte förrän dess.
- **Förväntad skala:** under 500 prenumeranter.
- **Textredigering:** ett riktigt CMS (Sanity) valdes framför Google Sheet — ger egna fält, textformatering och bilduppladdning, känns som en riktig adminsida. Tar lite längre tid att sätta upp men bättre för en publik, professionell sida.
- **E-postinkorgar:** alla tre adresser ska nås från EN Gmail-inkorg, men man ska kunna välja vilken adress ett mejl skickas från. Löses gratis med Cloudflare Email Routing (vidarebefordran in) + Gmails "Skicka som" (för att välja avsändaradress ut). Kräver att domänen är köpt först, så detta sätts upp i samband med lanseringen.
- **Språk:** hela sidan skrivs om till enbart engelska, svenskan tas bort.

### Vald arkitektur
- **Adminpanel = Sanity CMS.** Ett gratis headless CMS med ett eget redigeringsgränssnitt ("Sanity Studio") där Aqtiers-medlemmar loggar in och redigerar: om oss-text, kontaktuppgifter, community-länkar, event/kalender, föreläsningsmaterial, nästa event-datum för nedräkningen. Hemsidan hämtar allt innehåll live från Sanity via API — ingen egen server behövs.
- **Nyhetsbrev + välkomstmejl:** riktigt inbäddat Mailchimp-formulär (gratis upp till 500 kontakter). Mailchimps inbyggda "Welcome"-automation skickar automatiskt ett välkomstmejl så fort någon anmäler sig — Mailchimps egen prenumerantlista fungerar som "databasen", ingen egen databas behövs.
- **Automatiskt utskick vid nytt event:** Sanity kan skicka en webhook när ett nytt event publiceras → Make.com (gratis, upp till 1000 körningar/månad) tar emot den och triggar ett mejlutskick via Mailchimp till prenumeranterna.
- **Frågelåda:** ett Google Form — anonyma svar samlas i ett sheet, helt gratis.
- **E-post på riktig domän:** Cloudflare Email Routing (gratis) vidarebefordrar `questions@`, `info@` och `partnerships@aqtier.se` till en gemensam Gmail-inkorg. Gmails "Skicka som"-funktion låter dig välja avsändaradress när du svarar/skriver nytt. Fler adresser går att lägga till senare på samma sätt, helt gratis.
- **Domän:** köps av Aqtiers strax innan lansering (inte nu under byggfasen). Fram tills dess körs sidan vidare på gratis GitHub Pages-adress.

### Ansvarsfördelning

**Aqtiers behöver skapa/sköta (kontobundet, kan inte göras av utvecklaren):**
- [ ] Sanity-konto (gratis)
- [ ] Mailchimp-konto + Audience/lista + aktivera "Welcome"-automation
- [ ] Make.com-konto, koppla Sanity-webhook → Mailchimp
- [ ] Google Form för frågelådan
- [ ] Köpa domänen `aqtier.se` (eller vald domän) — strax innan lansering
- [ ] Sätta upp Cloudflare Email Routing + Gmail "Skicka som" när domänen är köpt

**Utvecklaren bygger:**
- [ ] Sätta upp Sanity-scheman (Event, Föreläsning, Om oss, Kontakt, Länkar) och koppla Studio
- [ ] Koppla hemsidans sidor (Kalender, Föreläsningsmaterial, Om oss, Kontakt, nedräkning) till att hämta live-data från Sanity
- [ ] Bygga Sanity → Make.com → Mailchimp-kopplingen för automatiska eventutskick
- [ ] Byta nyhetsbrevsformuläret mot riktig Mailchimp-inbäddning
- [ ] Byta frågelådan mot Google Form-inbäddning
- [ ] Översätta allt innehåll på sidan till engelska
- [ ] Skriva en enkel steg-för-steg-instruktion för hur man redigerar i Sanity
- [ ] Koppla på riktig domän + e-postvidarebefordran när Aqtiers köpt domänen

**Framtida steg om communityt växer ur gratis-nivåerna:** utvärdera betald Mailchimp-nivå (fler än 500 prenumeranter) eller flytta e-post till en tjänst med riktiga separata inkorgar (t.ex. Zoho Mail, gratis upp till 5 användare, eller Google Workspace).

## Öppna frågor / pågående

- **GitHub Pages:** aktivering pausad — "Build and deployment"-sektionen syntes inte i Settings → Pages vid senaste försöket, trots att repot är publikt. Felsökning pågår.
- **Nästa steg i fas 2:** väntar på beslut om vad utvecklaren ska börja bygga först (Sanity-uppsättning och/eller engelsk översättning), samt att Aqtiers börjar skapa kontona ovan.

---
*Senast uppdaterad: 2026-08-18*
