# Överlämningsinstruktioner – Aqtiers hemsida

Den här filen är skriven för er i Aqtier som ska ta över och sköta hemsidan.
Inga tekniska förkunskaper behövs för det mesta. Sista avsnittet riktar sig
till en utvecklare om ni någon gång behöver anlita hjälp.

---

## Innehåll

1. [Så här hänger allt ihop](#1-så-här-hänger-allt-ihop)
2. [Redigera innehåll – det ni gör oftast](#2-redigera-innehåll--det-ni-gör-oftast)
3. [Nyhetsbrev och medlemsutskick](#3-nyhetsbrev-och-medlemsutskick)
4. [Frågelådan – var hamnar frågorna](#4-frågelådan--var-hamnar-frågorna)
5. [Mejladresserna](#5-mejladresserna)
6. [Konton ni äger – viktigt](#6-konton-ni-äger--viktigt)
7. [Vad som kostar pengar](#7-vad-som-kostar-pengar)
8. [Publicera ändringar i koden](#8-publicera-ändringar-i-koden)
9. [Om något går sönder](#9-om-något-går-sönder)
10. [För en utvecklare](#10-för-en-utvecklare)

---

## 1. Så här hänger allt ihop

Fyra delar, med olika uppgifter:

| Del | Vad den gör | Var |
|---|---|---|
| **Loopia** | Visar hemsidan för besökare, hanterar domän och mejl | loopia.se |
| **Sanity** | Där ni ändrar texter, event, bilder | er egen studio-adress |
| **Mailchimp** | Skickar nyhetsbrev och välkomstmejl | mailchimp.com |
| **GitHub** | Där koden förvaras (behövs bara vid designändringar) | github.com |

Det ni jobbar i dagligdags är **Sanity**. Där ändrar ni allt innehåll utan att
röra kod, och hemsidan uppdateras automatiskt.

---

## 2. Redigera innehåll – det ni gör oftast

Logga in på er Sanity-studio (adressen ser ut ungefär som
`https://aqtier.sanity.studio`). I menyn finns sex typer att välja mellan.

### Lägga till ett nytt event

1. Klicka **Event** i menyn → **Create new**
2. Fyll i:
   - **Event name** – namnet som visas på sidan
   - **Start date and time** – datum och klockslag
   - **Short description** – en mening om vad det handlar om
   - **Registration link** – länk dit folk anmäler sig (lämna tom så pekar
     knappen till nyhetsbrevet istället)
3. Klicka **Publish**

Eventet dyker automatiskt upp i kalendern. Är det närmast i tiden tar det
även över nedräkningen på startsidan.

### Lägga upp material från ett event

1. **Event material** → **Create new**
2. Välj **Category**: Lecture, Workshop eller Guest industry expert –
   det styr vilken rubrik materialet hamnar under
3. Fyll i titel, datum, talare och en kort beskrivning
4. Antingen **Link to material** (t.ex. en Google Drive- eller YouTube-länk)
   eller **Upload a file** om ni vill ladda upp direkt
5. **Publish**

### Ändra texter, kontaktuppgifter och länkar

1. **Site settings** → öppna dokumentet (det finns bara ett)
2. Fyll i under respektive flik:
   - **Logo & hero** – ladda upp loggan här, plus rubriken på startsidan
   - **About & vision** – texterna på Om-sidan
   - **Contact** – mejl, telefonnummer, partnerskapstext
   - **Social links** – Instagram, WhatsApp, SMS
3. **Publish**

Loggan byter automatiskt ut platshållaren på alla sidor när ni laddar upp den.

### Teamet, partnerskap och FAQ

Samma princip – **Team member**, **Partnership** respektive **FAQ question**
i menyn, **Create new**, fyll i, **Publish**.

Fältet **Sort order** styr ordningen: lägre siffra hamnar först. Vill ni att
Freja ska stå först sätter ni 1 på henne, 2 på nästa, och så vidare.

### När syns ändringen?

Inom någon minut. Ser ni inte ändringen direkt, ladda om sidan med
**Ctrl+Shift+R** (håller ni bara F5 kan webbläsaren visa en gammal version).

### Bjuda in fler redaktörer

sanity.io/manage → välj projektet → **Members** → **Invite**.
Gratisnivån rymmer 3 användare.

---

## 3. Nyhetsbrev och medlemsutskick

Sköts i Mailchimp. Den som fyller i sin mejladress på hemsidan hamnar
automatiskt i er lista och får ett välkomstmejl.

**Skicka ut ett nyhetsbrev:** logga in på mailchimp.com → **Campaigns** →
**Create** → välj er lista → skriv och skicka.

**Ändra välkomstmejlet:** Automations → er Welcome-automation → redigera texten.

Gratisnivån rymmer 500 kontakter. Närmar ni er taket hör Mailchimp av sig –
då får ni antingen betala eller rensa inaktiva adresser.

---

## 4. Frågelådan – var hamnar frågorna

Frågor som skickas via *Ask Aqtier* mejlas direkt till den adress som är
kopplad i Web3Forms (tanken är `questions@aqtier.se`). De sparas alltså inte
någonstans på hemsidan – de kommer som vanliga mejl.

Vill ni byta mottagaradress: logga in på web3forms.com och ändra där, eller
skapa en ny access key och lämna den till en utvecklare som byter i koden.

Gratisnivån rymmer 250 frågor per månad.

---

## 5. Mejladresserna

Alla adresser på `@aqtier.se` skapas i **Loopias kundzon**:

1. Logga in på loopia.se
2. Välj domänen → **E-post** → **Skapa nytt e-postkonto**
3. Skriv namnet före snabeln, välj lösenord

Obegränsat antal adresser ingår i webbhotellpaketet, så ni kan lägga till
fler när gruppen växer.

Läs mejlen antingen via **webmail.loopia.se** eller genom att lägga in
kontona i Outlook, Gmail eller mobilens mejlapp. Loopia visar vilka
inställningar som behövs (välj **IMAP**, inte POP3 – då synkas allt mellan
dator och mobil).

---

## 6. Konton ni äger – viktigt

Se till att **alla konton står i Aqtiers namn**, inte hos en privatperson som
sedan lämnar. Använd gärna en gemensam adress som `info@aqtier.se` som
inloggning, och se till att minst två personer kommer åt varje konto.

Checklista att gå igenom vid överlämning:

- [ ] **Loopia** (domän, webbhotell, mejl) – står i Aqtiers namn
- [ ] **Sanity** – Aqtier äger projektet, minst två medlemmar inbjudna
- [ ] **Mailchimp** – Aqtier äger kontot
- [ ] **Web3Forms** – kopplat till en Aqtier-adress
- [ ] **GitHub** – repot överfört till Aqtier, eller en kopia av koden sparad
- [ ] Lösenorden sparade någonstans hela gruppen kommer åt

Missas det här kan ni bli utelåsta från er egen hemsida. Det är den vanligaste
och dyraste tabben vid överlämningar.

---

## 7. Vad som kostar pengar

| Tjänst | Kostnad |
|---|---|
| Loopia webbhotell Privat | 39 kr/mån första året, sedan 159 kr/mån |
| Domännamn `.se` | ca 11 kr första året, sedan ca 150–200 kr/år |
| Sanity, Mailchimp, Web3Forms, GitHub | 0 kr på nuvarande nivåer |

Räkna med runt **600 kr första året**, därefter cirka **2 500 kr/år**.

Kostnader som kan tillkomma senare: Mailchimp om ni passerar 500 prenumeranter,
Sanity om ni behöver fler än 3 redaktörer.

**Viktigt:** domänen måste förnyas varje år. Missas betalningen slutar både
hemsidan och alla mejladresser fungera. Se till att fakturan går till en adress
någon faktiskt läser.

---

## 8. Publicera ändringar i koden

Behövs bara vid design- eller strukturändringar – inte för vanligt innehåll.

1. Ändra filerna lokalt
2. Ladda upp dem till Loopia via kundzonens filhanterare eller FTP,
   till mappen `public_html`
3. Ladda om sidan med Ctrl+Shift+R

**Ladda inte upp dessa** – de fyller ingen funktion för besökare, och allt i
`public_html` går att läsa för vem som helst:

- `README.md`
- `ÖVERLÄMNING.md` (den här filen)
- `sanity-schemas/`
- `devserver.py`

---

## 9. Om något går sönder

**Hemsidan visar en gammal version** – tryck Ctrl+Shift+R. Webbläsaren sparar
en kopia som ibland ligger kvar.

**En ändring i Sanity syns inte** – kontrollera att ni tryckt **Publish** och
inte bara sparat utkastet.

**Hela sidan är nere** – kontrollera först att domänfakturan är betald hos
Loopia. Det är den vanligaste orsaken. Annars, kontakta Loopias support, de
svarar på svenska.

**Innehållet försvann men designen finns kvar** – hemsidan når inte Sanity.
Sidan visar då sina platshållartexter istället för att krascha. Kontrollera
att Sanity-projektet är igång.

---

## 10. För en utvecklare

Statisk sida i ren HTML, CSS och JavaScript. Inget byggsteg, inga
beroenden – filerna körs som de är.

**Struktur**

| Fil | Innehåll |
|---|---|
| `index.html` | Startsida med nedräkning, signup, community-länkar |
| `materials.html` | Eventmaterial i tre kategorier |
| `calendar.html` | Månadskalender + eventlista |
| `about.html` | Om oss, vision, partnerskap |
| `contact.html` | Kontaktuppgifter, team, kontaktformulär |
| `questions.html` | Frågelåda + FAQ |
| `css/style.css` | All styling |
| `js/script.js` | Meny, nedräkning, kalender, formulär |
| `js/cms.js` | Hämtar innehåll från Sanity |
| `sanity-schemas/` | Schemafiler + uppsättningsguide |
| `devserver.py` | Lokal utvecklingsserver utan cache |

**Designprinciper** – färgerna är låsta enligt kravspec: bakgrund `#F4F6F0`,
text `#26397A`, accent `#120C76`. Geometrin är kvadratisk och platt efter
förebild från kth.se: inga rundade hörn, inga skuggor, block separeras av
tunna linjer. Typsnitt: Instrument Serif för rubriker, Inter för brödtext.

**CMS-kopplingen** – `js/cms.js` hämtar innehåll från Sanity och ersätter
platshållarna. Elementen som fylls är markerade med `data-`-attribut i HTML.
Går Sanity inte att nå behåller sidan sina platshållare istället för att
krascha. Projekt-ID sätts högst upp i filen.

**Lokal utveckling**

```bash
python devserver.py 8931
```

Öppna sedan `http://localhost:8931`. Servern skickar no-cache-headers så att
ändringar syns direkt.

**Att tänka på** – tillägg av nya CMS-fält kräver ändring på tre ställen:
schemat i `sanity-schemas/`, GROQ-frågan i `cms.js`, och ett `data-`-attribut
i HTML:en.

---

*Skriven 2026-08-20. Uppdatera gärna filen när något ändras.*
