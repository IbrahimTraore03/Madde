# Aqtier – Hemsida

> **Namnet stavas "Aqtier"** (utan s) — bekräftat i kravspec v2, 2026-08-20.
> Tidigare versioner av sidan använde felaktigt "Aqtiers".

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
| `index.html` | Home — hero, "Sign up here", nedräkning, Sign up, Stay connected, snabblänkar |
| `materials.html` | Event materials i tre kategorier: Lectures, Workshops, Guest industry experts |
| `calendar.html` | Upcoming events — månadskalender + eventlista |
| `contact.html` | Kontaktuppgifter, teamet, partnerships, kontaktformulär |
| `questions.html` | Ask Aqtier (anonym frågelåda) + FAQ |
| `about.html` | About Aqtier, Our vision, Our partnerships |
| `css/style.css` | Delad styling — Instrument Serif (rubriker) + Inter (brödtext) |
| `js/script.js` | Mobilmeny, nedräkning, formulär, kalenderlogik |
| `js/cms.js` | Hämtar innehåll från Sanity (vilande tills projekt-ID satts) |

### Innehåll som är på plats (från kravspec v2, 2026-08-20)
- [x] About Aqtier-text och Our vision
- [x] Sign up- och Stay connected-texter
- [x] Event materials-intro + tre kategorier
- [x] Upcoming events-intro
- [x] Kontakt: `info@aqtier.se`, teamet (4 personer med mejl), `partnerships@aqtier.se`
- [x] Ask Aqtier-text + fyra FAQ-frågor
- [x] Partnerskap: KTH, Jönköpings universitet, Handelshögskolan, Linköpings universitet

### Platshållare som fortfarande saknas
- [ ] Riktig logga (platshållarcirkel med 💰 i headern) — laddas upp i Sanity
- [ ] Nästa events namn och datum — läggs in i Sanity
- [ ] Telefonnummer (just nu `08-00 00 00 00`, markerat som ej bekräftat)
- [ ] Länkar: Instagram, WhatsApp, SMS-anmälan
- [ ] Beskrivningar för de fyra partnerskapen ("In our collaboration with …")
- [ ] Riktigt eventmaterial (titlar, datum, filer/länkar)
- [ ] Teamets jobbtitlar är preliminära enligt kravspec — bekräfta före lansering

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
- **Budget:** gratis-nivåer för alla verktyg. Undantag: **domän + webbhotell kostar** — köps av Aqtiers själva när sidan är redo att gå live, inte förrän dess.
- **Förväntad skala:** under 500 prenumeranter.
- **Textredigering:** ett riktigt CMS (Sanity) valdes framför Google Sheet — ger egna fält, textformatering och bilduppladdning, känns som en riktig adminsida. Tar lite längre tid att sätta upp men bättre för en publik, professionell sida.
- **Hosting:** ändrat beslut — inte GitHub Pages längre. Aqtiers vill inte att GitHub ska vara värd för den publika live-sidan (GitHub Pages på gratisplanen kräver dessutom att repot är publikt om man skulle vilja hosta därifrån). GitHub-repot förblir publikt men används bara som källkodsförvaring/backup.
- **Domän + webbhotell:** köps ihop hos **Loopia**. Loopias hotellpaket ger obegränsat antal e-postadresser på domänen, vilket löser e-postkraven utan extra verktyg (se nedan).
- **E-postinkorgar:** löses direkt via Loopia — riktiga mejlkonton skapas för `questions@`, `info@`, `partnerships@aqtier.se` (och fler senare, ingår i hotellpaketet). Går att läsa/skriva via Loopias webbmail, eller koppla in i Gmail (Hämta post från andra konton via POP3 + "Skicka som") om man vill ha allt i en gemensam inkorg och kunna välja avsändaradress, precis som önskat.
- **Språk:** hela sidan skrivs om till enbart engelska, svenskan tas bort.

### Vald arkitektur
- **Adminpanel = Sanity CMS.** Ett gratis headless CMS med ett eget redigeringsgränssnitt ("Sanity Studio") där Aqtiers-medlemmar loggar in och redigerar: om oss-text, kontaktuppgifter, community-länkar, event/kalender, föreläsningsmaterial, nästa event-datum för nedräkningen. Hemsidan hämtar allt innehåll live från Sanity via API — ingen egen server behövs.
- **Nyhetsbrev + välkomstmejl:** riktigt inbäddat Mailchimp-formulär (gratis upp till 500 kontakter). Mailchimps inbyggda "Welcome"-automation skickar automatiskt ett välkomstmejl så fort någon anmäler sig — Mailchimps egen prenumerantlista fungerar som "databasen", ingen egen databas behövs.
- **Automatiskt utskick vid nytt event:** Sanity kan skicka en webhook när ett nytt event publiceras → Make.com (gratis, upp till 1000 körningar/månad) tar emot den och triggar ett mejlutskick via Mailchimp till prenumeranterna.
- **Frågelåda:** ändrat beslut — inte Google Form längre. Frågorna ska maila direkt till en Aqtiers-inkorg istället för att samlas i ett externt Google-formulär. Löst med **Web3Forms** (gratis, upp till 250 inskick/månad): formuläret ligger kvar som det är på `questions.html`, men skickas nu (via `js/script.js` → `initEmailForms`) direkt till en mejladress som väljs när man skapar en gratis access key på web3forms.com. Kräver ingen egen backend.
- **Hosting/publicering:** statiska filerna (HTML/CSS/JS) laddas upp till Loopia-webbhotellet via deras filhanterare eller FTP när vi vill publicera en uppdatering — inget bygg-steg krävs eftersom sidan är helt statisk.
- **Domän + e-post:** köps/skapas av Aqtiers hos Loopia strax innan lansering (inte nu under byggfasen). Fram tills dess körs sidan lokalt/i förhandsgranskning.

### Ansvarsfördelning

**Aqtiers behöver skapa/sköta (kontobundet, kan inte göras av utvecklaren):**
- [ ] Sanity-konto (gratis)
- [ ] Mailchimp-konto + Audience/lista + aktivera "Welcome"-automation
- [ ] Make.com-konto, koppla Sanity-webhook → Mailchimp
- [ ] Skaffa en Aqtiers-mejladress att ta emot frågor på (tillfällig, tills `questions@aqtier.se` finns) — **väntar på detta just nu**
- [ ] Skapa gratis Web3Forms-konto med den mejladressen, hämta access key
- [ ] Köpa domän + webbhotellpaket hos Loopia — strax innan lansering
- [ ] Skapa e-postkontona (`questions@`, `info@`, `partnerships@aqtier.se`) i Loopias kontrollpanel när domänen finns, ev. koppla in dem i Gmail

**Utvecklaren bygger:**
- [x] Sätta upp Sanity-scheman — sex typer i `sanity-schemas/` (Site settings, Event, Event material, Team member, Partnership, FAQ) med guide i `sanity-schemas/SETUP.md`
- [x] Koppla hemsidans sidor till att hämta live-data från Sanity — `js/cms.js` är byggd och vilande; aktiveras genom att klistra in projekt-ID:t (steg 5 i SETUP.md). Tills dess visar sidan platshållarna som vanligt
- [x] Designpass: Instrument Serif + Inter, större hero och nedräkning, mjukare kort med hover, blur i headern, FAQ- och team-sektioner
- [ ] Bygga Sanity → Make.com → Mailchimp-kopplingen för automatiska eventutskick
- [ ] Byta nyhetsbrevsformuläret mot riktig Mailchimp-inbäddning
- [x] Koppla frågelådans formulär till Web3Forms (`questions.html` + `js/script.js` → `initEmailForms`) — kodklart, väntar på riktig access key innan det är skarpt
- [x] Översätta allt innehåll på sidan till engelska
- [ ] Skriva en enkel steg-för-steg-instruktion för hur man redigerar i Sanity
- [ ] Ladda upp sidan till Loopia-webbhotellet och koppla domänen när Aqtiers köpt paketet

**Framtida steg om communityt växer ur gratis-nivåerna:** utvärdera betald Mailchimp-nivå (fler än 500 prenumeranter) eller flytta e-post till en tjänst med riktiga separata inkorgar (t.ex. Zoho Mail, gratis upp till 5 användare, eller Google Workspace).

## Öppna frågor / pågående

- **GitHub Pages:** inte längre aktuellt — vi hostar via Loopia istället (se Fas 2). GitHub-repot förblir publikt men används bara som källkodsförvaring.
- **Nästa steg i fas 2:** kodsidan av Sanity-integrationen är klar (vilande). Blockerat av att Aqtiers skapar konton: **Sanity** (följ `sanity-schemas/SETUP.md`), **Mailchimp**, senare Make.com och Loopia. Även Aqtiers-mejladress för frågelådan väntas fortfarande.
- **Vid uppladdning till Loopia:** ladda INTE upp `README.md` eller `sanity-schemas/`-mappen — de är intern dokumentation. Allt i webbroten blir publikt läsbart.

---
*Senast uppdaterad: 2026-08-18*
