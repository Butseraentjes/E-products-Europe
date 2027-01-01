# Plan: E-Products Europe als servicecenter

*1 januari 2027. Opdracht van Peter: de hoofdsite moet meer zijn dan de lijst van onze eigen
winkels. We bieden ook diensten aan: reels, wekelijks posten en 3D-werelden, in België,
Nederland, Duitsland en Frankrijk.*

## 1 · Het verhaal in één zin

> **Wij verkopen zelf online sinds 2011. Wat we daarvoor leerden maken, maken we nu ook voor u.**

Daarom blijven de 22+ eigen winkels op de site staan, maar ze krijgen een andere rol: ze zijn
het **bewijs**, niet meer het onderwerp. Een bureau toont klanten; wij tonen eerst onze eigen zaak.

## 2 · Wat we aanbieden

| Dienst | Voor wie | Prijs op de site | Volgende stap voor de klant |
|---|---|---|---|
| **Een reel** | elke zaak met een product, een gezicht of een idee | **€ 100 per reel, ook de eerste** (modellen daarbij inbegrepen), excl. btw (Peter, 1 jan 2027) | idee doorsturen |
| **Elke week een reel, door ons gepost** | wie er zelf geen tijd voor heeft | **vanaf € 595 per maand**: 4 reels, posten inbegrepen, minstens 3 maanden (Peter, 1 jan 2027) | aantal en kanalen doorgeven |
| **Een ruimte in de 3D-stad** (we-kopen.be) | winkels die er snel bij willen zijn | vanaf-prijs van we-kopen.be | naar we-kopen.be of vraag stellen |
| **Een eigen 3D-wereld** | merken, toonzalen, makers | prijs op maat | plannen of foto's doorsturen |
| **Een website of webwinkel** | wie nog niets heeft | prijs op maat | vraag stellen |
| **Houten meubelen voor organisaties** | gemeenten, scholen, horeca | offerte (bestond al) | bestaand offerteformulier |

*"Website of webwinkel" is een aanvulling van Claude. Niet gewenst? Eén regel schrappen in
`data/diensten.json`.*

## 3 · Zo zit de site in elkaar

| Pagina | Doel | Wat verandert er |
|---|---|---|
| **Start** | in vijf tellen tonen wat we voor een zaak kunnen maken | volledig nieuw: bezoeker kiest een dienst en ziet ze meteen bewegen |
| **Reels** | verkopen | nieuw: voorbeelden, prijs, werkwijze, wat u krijgt, vragen |
| **3D-werelden** | verkopen | nieuw: in de stad of een eigen wereld |
| **Onze winkels** | bewijs, en klanten naar de juiste winkel sturen | blijft, winkelkiezer per land komt hier bij |
| **Houten meubelen** | offertes van organisaties | blijft, zelfde adres en zelfde formulier |
| **De groep** | wie zit erachter | blijft |
| **Contact** | elke vraag in minder dan een minuut | nieuw: kort formulier met drie verplichte velden |
| **Voorwaarden** | duidelijk over formaat, bijsturen, rechten en betaling | nieuw |
| **Privacy** | wat we met gegevens en foto's doen | nieuw (ontbrak, terwijl er al een formulier stond) |
| **Documenten** | technische fiches | blijft, verhuist van het hoofdmenu naar de voet |

Alle bestaande adressen blijven bestaan. Niets wat Google kent, gaat verloren.

## 4 · Zo makkelijk mogelijk contact

- Op elke dienst staat een knop die **al ingevuld** naar het formulier gaat ("een reel", "een 3D-wereld").
- Verplicht zijn alleen **naam, e-mail en de vraag**. Bedrijf, website en land mogen.
- We beloven wat we waarmaken: antwoord binnen 24 uur, ook in het weekend.
- Een vraag over een dienst wordt een Zendesk-ticket met het label `epeurope-dienst`, los van de meubeloffertes.
- Mislukt het versturen, dan zegt de site dat eerlijk en geeft ze het e-mailadres.

## 5 · Per land

| Land | Pagina's | Waarop we gevonden willen worden |
|---|---|---|
| België, Nederland | nl | reel laten maken, 3D-showroom laten maken, virtuele showroom |
| Duitsland | de | Reel erstellen lassen, virtueller Showroom, 3D-Showroom |
| Frankrijk, Wallonië | fr | créer un reel pour entreprise, showroom virtuel, boutique 3D |
| overige | en | reels for business, virtual showroom |

Alle diensten lopen via **E-Products Europe BV** (ook voor Duitsland en Frankrijk): één plek voor
facturen, rechten en afspraken. De meubeloffertes blijven per land bij de juiste vennootschap.

## 6 · Afspraken die in de voorwaarden komen (voorstel)

1. Een reel is een staand mp4-bestand (9:16), 720 × 1280 pixels, 10 tot 20 seconden, met geluid. Groter kan op aanvraag.
2. De klant keurt eerst het **idee** goed, dan pas maken we de film.
3. **Fouten van ons** (verkeerd logo, schrijffout, product klopt niet) herstellen we altijd gratis.
4. Daarnaast is er **één ronde bijsturing** inbegrepen, te vragen binnen 7 dagen. Een extra ronde kost € 35. Een ander idee is een nieuwe reel.
5. De klant heeft toestemming van de mensen op de foto's. Van kinderen: van de ouders.
6. Beelden van de klant gebruiken we alleen voor de klant.
7. Reels worden met AI gemaakt. Dat label blijft staan bij het posten (Europese AI-regels sinds 2 augustus 2026).
8. Geen belofte over aantal kijkers of verkopen.

*De punten die Peter nog moet beslissen staan niet hier (deze map is openbaar), maar in het gesprek van 1 januari 2027.*

## Gekozen door Peter, 1 jan 2027

- **Reels altijd zonder voice-over** (werkt niet goed, zeker niet in NL en BE): beeld, muziek, geluid en waar nodig korte tekst.
- **Eerst klanten binnenhalen, instap zo laag mogelijk:** losse reel voorop, maandpakket is een kleine extra; één vaste prijs van € 100 per reel, ook voor de eerste. Geen tijdelijke actie: wie een maand later komt, mag zich niet bekocht voelen.
