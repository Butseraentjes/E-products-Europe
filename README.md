# e-productseurope.com — de koepelsite van de groep

De site van **E-Products Europe BV** (holding én Belgische werkmaatschappij) met de twee
dochters eronder: **E-Products Deutschland GmbH** en **E-Products France SARL**.

Het plan staat in `SEO-WOOD/PLAN-EPRODUCTSEUROPE.md`. Wat Peter nog moet bevestigen,
staat in `TE-BEVESTIGEN.md`.

**Live sinds 1 oktober 2026.** Het ontwerp staat in `ONTWERPPLAN.md`. In januari 2027 werd de
site een **servicecenter** (reels, wekelijks posten, 3D-werelden, websites): het plan daarvoor
staat in `PLAN-SERVICECENTER.md`.

## Waarvoor deze site dient

1. **Diensten verkopen** — reels (vaste prijs per film, geen abonnement; prijzen en tijdelijke actie in `data/diensten.json`), elke week een reel, 3D-werelden en websites,
   voor klanten in België, Nederland, Duitsland en Frankrijk. Op elke dienstenpagina staat
   hetzelfde korte formulier.
2. **De zakelijke balie voor meubelen** — een offerteformulier dat op het land van de klant
   naar de juiste vennootschap routeert.
3. **De winkelkiezer** — welke eigen winkel hoort bij welk land. De winkels zijn meteen het
   bewijs dat we zelf doen wat we verkopen.
4. **Het gezicht van de groep** en **de documentenkast** (maten, gewichten, houtsoort).

Wat er bewust **niet** op staat: prijzen van meubelen, productpagina's en
verkoop-zoekwoorden voor meubelen. Die horen in de webwinkels.

## Bouwen

```bash
node scripts/productdata.mjs   # productkern → data/producten.json + nakijklijst
node scripts/bouw.mjs          # data + teksten → public/
node scripts/vervangers.mjs    # de pagina's die de twee oude folders vervangen
```

`public/` is het resultaat: 40 pagina's (4 talen × 10 pagina's), een taalkiezer,
`robots.txt` en `sitemap.xml`. Alles statisch. `public/` staat **in git**: elke push naar
`main` zet de site live (Render), dus bouw altijd vóór u commit.

Lokaal bekijken, mét werkende formulieren (er komt geen ticket van):

```bash
node scripts/voorbeeld.mjs     # http://localhost:8788/nl/
```

## Diensten aanpassen

| wat | waar |
|---|---|
| prijs van een reel (eerste, volgende, extra ronde), prijs per maand, pixels, aantal rondes, prijs van de 3D-stad | `data/diensten.json` (overal tegelijk, ook in de voorwaarden) |
| films toevoegen | `data/reels.json` + vier bestanden in `src/reels/`: `<id>.mp4` (het origineel, niet opnieuw samenpersen), `<id>-kort.mp4` (6 s, zonder geluid, 720 × 1280), `<id>-smal.mp4` (idem voor gsm, 540 × 960), `<id>.webp` |
| teksten van start, reels, 3D, contact | `src/teksten-diensten.mjs` |
| voorwaarden en privacy | `src/voorwaarden.mjs` (verhoog `VERSIE`) |

Films die nog op toestemming wachten, staan met hun eigen `reels.json` in `src/reels-wacht/`
(niet in git) en komen alleen in het lokale voorbeeld. Is er toestemming: bestanden naar
`src/reels/` verplaatsen, de regel naar `data/reels.json` en `wacht` weghalen.

## Hoe een aanvraag verloopt

```
  bezoeker vult in
        │
        ▼
  POST /api/aanvraag        ← Pages Function (functions/api/[[pad]].js)
        │                     die worker/worker.mjs draait
        ├── valideert server-side (de browser krijgt nooit het laatste woord)
        ├── bepaalt de vennootschap uit het land
        ├── bewaart in KV  ← DIT is de waarheid
        └── probeert een mail naar support (mag mislukken)
        │
        ▼
  pagina zegt pas "gelukt" als de opslag gelukt is;
  anders toont ze het e-mailadres. Nooit een valse bevestiging.
        │
        ▼
  node scripts/aanvragen-ophalen.mjs --confirm   (op Peters Mac, met het Zendesk-token)
        │                     draait elke 5 min via launchd (launchd/be.e-productseurope.aanvragen.plist,
        │                     sinds 23 okt 2026; log in logs/aanvragen.log)
        └── maakt een Zendesk-ticket met tag epeurope-aanvraag + epeurope-<firma>
            (een vraag over een dienst: epeurope-dienst) en vinkt de aanvraag af in KV
```

Waarom zo: het oude formulier opende een `mailto:`-venster en meldde daarna **altijd**
"Request Sent!". In 16.728 Zendesk-tickets staat geen enkele aanvraag van dat formulier.
Hier kan een aanvraag niet verloren gaan, en het Zendesk-token blijft op Peters Mac.

## Uitrollen

**Cloudflare Pages** (gratis, geen slaapstand — zoals de andere zustersites):

1. Pages-project koppelen aan deze repo.
   Build command: `node scripts/productdata.mjs && node scripts/bouw.mjs`
   Output directory: `public`
   *(Draait de bouw op Cloudflare, dan is `kern.db` daar niet beschikbaar. Commit
   daarom `data/producten.json` mee en gebruik als build command alleen
   `node scripts/bouw.mjs`.)*
2. Settings → Functions:
   - KV-binding **AANVRAGEN** → een namespace (`npx wrangler kv namespace create AANVRAGEN`)
   - Secret **BEHEER_SLEUTEL** → een lang wachtwoord
   - Secret **EMAILJS_PRIVATE** → optioneel, voor de mailmelding
   - Variabelen **EMAILJS_PUBLIC**, **EMAILJS_SERVICE**, **EMAILJS_TPL_ADMIN**
3. Custom domain: `www.e-productseurope.com` (het Pages-project staat al klaar uit de
   Render-verhuizing; zie het geheugen `project-render-naar-pages`).
4. In `SEO-WOOD/.env`: `EPEUROPE_WORKER` en `EPEUROPE_BEHEER_SLEUTEL` voor het ophaalscript.

De aparte Worker in `worker/` is er voor wie liever los van Pages uitrolt
(`npx wrangler deploy`); de logica is dezelfde.

## Regels die in de code zitten

- Geen FSC of PEFC, in geen enkele taal.
- Over meubelen nooit "wij maken/produceren" — wél "wij leveren zelf, met eigen bestelwagens".
- Levertermijnen alleen uit `data/groep.json › levering`; nooit een nieuw cijfer.
- Geen rekeningnummers (die stonden openbaar op de oude Belgische én Duitse pagina).
- Geen prijzen van meubelen. Diensten wel: de prijs van een reel staat in `data/diensten.json`.
- Diensten levert en factureert E-Products Europe BV, voor elk land.
- Geen film van een klant zonder toestemming.
- Gewichten altijd met "ca." — het Shopify-gewicht is Peters eigen opgave en staat
  soms bewust hoger.
- Spreekt de productnaam de gemeten maat tegen, dan komt er "op aanvraag" te staan en
  gaat de rij naar `TE-BEVESTIGEN-producten.md`.
- Merknaam "Tekora" wordt uit de artikelnamen gehaald; het merk is E-woodproducts.

## Mappen

| map | wat |
|---|---|
| `data/` | `groep.json` (met de hand, bevestigde feiten) · `producten.json` (gegenereerd) · `beelden.json` (welke foto's, en welke bewust niet) |
| `src/` | `teksten.mjs` + `teksten-diensten.mjs` (vier talen naast elkaar) · `voorwaarden.mjs` · `stijl.css` · `diensten.js` · `reels/` · `wereld/` · `winkels/` |
| `scripts/` | bouwen, productdata, vervangers, aanvragen ophalen |
| `worker/` | de aanvraagverwerking (ook als losse Worker uit te rollen) |
| `functions/` | koppelt `/api/*` aan de Worker op Cloudflare Pages |
| `vervangers/` | index.html voor de twee oude folders → doorverwijzing naar de koepel |
| `public/` | het resultaat (in git, gaat live bij een push naar `main`) |
