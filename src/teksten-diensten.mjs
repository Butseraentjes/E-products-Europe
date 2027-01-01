// Teksten van het servicecenter: start, reels, 3D-werelden, contact.
// Zelfde regels als teksten.mjs (bovenaan daar). Extra voor de diensten:
//  · hier mogen "wij maken" en een prijs wél: reels en 3D-werelden maken we echt zelf
//  · prijzen en aantallen komen uit data/diensten.json, nooit met de hand in een tekst
//  · geen levertermijn, geen belofte over kijkers of verkopen
//  · eerlijk dat reels met AI gemaakt worden
//
// v(nl, fr, de, en): vier talen naast elkaar.
const v = (nl, fr, de, en) => ({ nl, fr, de, en });

export const TD = {
  // ─── algemeen ────────────────────────────────────────────────────────────
  'site.kenmerk': v('SERVICECENTER · BE · NL · DE · FR', 'CENTRE DE SERVICES · BE · NL · DE · FR', 'SERVICECENTER · BE · NL · DE · FR', 'SERVICE CENTRE · BE · NL · DE · FR'),
  'nav.reels': v('Reels', 'Reels', 'Reels', 'Reels'),
  'nav.wereld': v('3D-werelden', 'Mondes 3D', '3D-Welten', '3D worlds'),
  'nav.zakelijk': v('Houten meubelen', 'Meubles en bois', 'Holzmöbel', 'Wooden furniture'),
  'nav.contact': v('Contact', 'Contact', 'Kontakt', 'Contact'),
  'nav.vraag': v('Stel uw vraag', 'Poser une question', 'Frage stellen', 'Ask a question'),
  'nav.voorwaarden': v('Voorwaarden voor diensten', 'Conditions des services', 'Bedingungen für Dienste', 'Terms for services'),
  'nav.privacy': v('Privacy', 'Vie privée', 'Datenschutz', 'Privacy'),
  'voet.diensten': v('Diensten', 'Services', 'Dienste', 'Services'),
  'voet.groep': v(
    'Servicecenter voor reels en 3D-werelden, en de groep achter onze eigen webwinkels in België, Nederland, Duitsland en Frankrijk.',
    'Centre de services pour reels et mondes 3D, et groupe derrière nos propres boutiques en Belgique, aux Pays-Bas, en Allemagne et en France.',
    'Servicecenter für Reels und 3D-Welten und die Gruppe hinter unseren eigenen Shops in Belgien, den Niederlanden, Deutschland und Frankreich.',
    'Service centre for reels and 3D worlds, and the group behind our own web shops in Belgium, the Netherlands, Germany and France.'
  ),

  // ─── de vier diensten (keuzelijst op de start, kaartjes, formulier) ───────
  'dienst.reel': v('Een reel', 'Un reel', 'Ein Reel', 'A reel'),
  'dienst.week': v('Elke week een reel', 'Un reel chaque semaine', 'Jede Woche ein Reel', 'A reel every week'),
  'dienst.wereld': v('Een 3D-wereld', 'Un monde 3D', 'Eine 3D-Welt', 'A 3D world'),
  'dienst.web': v('Een website of webwinkel', 'Un site ou une boutique en ligne', 'Eine Website oder ein Online-Shop', 'A website or web shop'),
  'dienst.meubel': v('Houten meubelen', 'Meubles en bois', 'Holzmöbel', 'Wooden furniture'),
  'dienst.anders': v('Iets anders', 'Autre chose', 'Etwas anderes', 'Something else'),
  'dienst.reel.kort': v('Film van {van} tot {tot} seconden, klaar om te posten', 'Film de {van} à {tot} secondes, prêt à publier', 'Film von {van} bis {tot} Sekunden, fertig zum Posten', 'A film of {van} to {tot} seconds, ready to post'),
  'dienst.week.kort': v('Wij maken de film en zetten hem op uw kanalen', 'Nous créons le film et le publions sur vos comptes', 'Wir machen den Film und posten ihn auf Ihren Kanälen', 'We make the film and post it on your channels'),
  'dienst.wereld.kort': v('Uw klant wandelt door uw winkel of toonzaal', 'Votre client se promène dans votre boutique ou showroom', 'Ihre Kunden spazieren durch Ihren Laden oder Showroom', 'Your customer walks through your shop or showroom'),
  'dienst.web.kort': v('Gebouwd door mensen die zelf online verkopen', 'Conçu par des gens qui vendent eux-mêmes en ligne', 'Gebaut von Leuten, die selbst online verkaufen', 'Built by people who sell online themselves'),
  'prijs.maat': v('prijs op maat', 'prix sur mesure', 'Preis auf Anfrage', 'custom quote'),
  'prijs.excl': v('excl. btw', 'hors TVA', 'zzgl. MwSt.', 'excl. VAT'),
  'prijs.perreel': v('per reel', 'par reel', 'pro Reel', 'per reel'),
  'prijs.eerste': v('eerste reel', 'premier reel', 'erstes Reel', 'first reel'),
  'prijs.daarna': v('daarna € {prijs}', 'ensuite {prijs} €', 'danach {prijs} €', 'then €{prijs}'),
  'prijs.permaand': v('per maand', 'par mois', 'pro Monat', 'per month'),
  'prijs.vanaf': v('vanaf', 'dès', 'ab', 'from'),

  // ─── startpagina ─────────────────────────────────────────────────────────
  'home.titel': v(
    'Reels en 3D-werelden voor uw zaak | E-Products Europe',
    'Reels et mondes 3D pour votre entreprise | E-Products Europe',
    'Reels und 3D-Welten für Ihr Geschäft | E-Products Europe',
    'Reels and 3D worlds for your business | E-Products Europe'
  ),
  'home.meta': v('Uw eerste reel voor € {eerste}, daarna € {prijs}. Of elke week een film op uw sociale media, of een 3D-wereld waar uw klant doorheen wandelt. Door een groep die zelf {n} webwinkels heeft, in BE, NL, DE en FR.', 'Votre premier reel pour {eerste} €, ensuite {prijs} €. Ou un film chaque semaine sur vos réseaux, ou un monde 3D où vos clients se promènent. Par un groupe qui gère lui-même {n} boutiques en ligne (BE, NL, DE, FR).', 'Ihr erstes Reel für {eerste} €, danach {prijs} €. Oder jede Woche ein Film auf Ihren Kanälen, oder eine 3D-Welt zum Durchgehen. Von einer Gruppe mit {n} eigenen Online-Shops in BE, NL, DE und FR.', 'Your first reel for €{eerste}, then €{prijs}. Or a film on your social media every week, or a 3D world your customers can walk through. By a group that runs {n} web shops of its own in BE, NL, DE and FR.'),
  'home.kop1': v('Uw zaak', 'Votre entreprise', 'Ihr Geschäft', 'Your business'),
  'home.kop2': v('in beeld.', 'en images.', 'groß im Bild.', 'on screen.'),
  'home.lood': v(
    'Wij maken reels en 3D-werelden voor winkels, merken en horeca. Alles wat u hier ziet, maakten we eerst voor onszelf: wij verkopen al online sinds {jaar}.',
    'Nous créons des reels et des mondes 3D pour les boutiques, les marques et les restaurants. Tout ce que vous voyez ici, nous l’avons d’abord créé pour nous : nous vendons en ligne depuis {jaar}.',
    'Wir machen Reels und 3D-Welten für Läden, Marken und Gastronomie. Alles, was Sie hier sehen, haben wir zuerst für uns selbst gemacht: Wir verkaufen seit {jaar} online.',
    'We make reels and 3D worlds for shops, brands and restaurants. Everything you see here, we first made for ourselves: we have been selling online since {jaar}.'
  ),
  'home.kies': v('Wat mogen we voor u maken?', 'Que pouvons-nous créer pour vous ?', 'Was dürfen wir für Sie machen?', 'What can we make for you?'),
  'home.vraagaan': v('Vraag dit aan', 'Demander ceci', 'Das anfragen', 'Ask for this'),
  'home.meer': v('Meer uitleg', 'En savoir plus', 'Mehr dazu', 'Read more'),
  'podium.reel': v('Gemaakt voor onze eigen winkel', 'Créé pour notre propre boutique', 'Für unseren eigenen Shop gemacht', 'Made for our own shop'),
  'podium.week': v('Vier weken, vier films, op uw eigen kanalen', 'Quatre semaines, quatre films, sur vos propres comptes', 'Vier Wochen, vier Filme, auf Ihren eigenen Kanälen', 'Four weeks, four films, on your own channels'),
  'podium.wereld': v('Onze 3D-stad: we-kopen.be', 'Notre ville en 3D : we-kopen.be', 'Unsere 3D-Stadt: we-kopen.be', 'Our 3D city: we-kopen.be'),
  'podium.web': v('Onze eigen webwinkels', 'Nos propres boutiques en ligne', 'Unsere eigenen Online-Shops', 'Our own web shops'),
  'podium.weekn': v('Week {n}', 'Semaine {n}', 'Woche {n}', 'Week {n}'),
  'podium.gepost': v('gepost', 'publié', 'gepostet', 'posted'),

  'home.reels.kop': v('Twintig seconden waar mensen voor blijven hangen.', 'Vingt secondes qui retiennent l’attention.', 'Zwanzig Sekunden, bei denen man hängen bleibt.', 'Twenty seconds people stop scrolling for.'),
  'home.reels.tekst': v(
    'Deze films maakten we voor onze eigen winkel. Met onze eigen gezichten, onze eigen producten en soms een kreeft. Tik op een film voor het geluid.',
    'Ces films, nous les avons créés pour notre propre boutique. Avec nos visages, nos produits et parfois un homard. Touchez un film pour le voir avec le son.',
    'Diese Filme haben wir für unseren eigenen Shop gemacht. Mit unseren eigenen Gesichtern, unseren eigenen Produkten und manchmal einem Hummer. Tippen Sie auf einen Film, um ihn mit Ton zu sehen.',
    'We made these films for our own shop. With our own faces, our own products and the occasional lobster. Tap a film to watch it with sound.'
  ),
  'home.reels.knop': v('Zo maken we een reel', 'Comment nous créons un reel', 'So entsteht ein Reel', 'How we make a reel'),
  'reels.linde': v(
    'Ook restaurant Linde 52 in Lebbeke kreeg zijn eigen films van ons.',
    'Le restaurant Linde 52 à Lebbeke a lui aussi reçu ses propres films.',
    'Auch das Restaurant Linde 52 in Lebbeke hat eigene Filme von uns.',
    'Restaurant Linde 52 in Lebbeke has its own films from us too.'
  ),

  'home.wereld.kop': v('Een winkel die nooit dichtgaat.', 'Une boutique qui ne ferme jamais.', 'Ein Laden, der nie schließt.', 'A shop that never closes.'),
  'home.wereld.tekst': v(
    'Wij bouwden een hele stad in 3D, en een toonzaal voor onze eigen meubelen. U kunt er vandaag nog binnenlopen, gewoon in uw browser. Zo’n wereld bouwen we ook voor u.',
    'Nous avons construit toute une ville en 3D, et un showroom pour nos propres meubles. Vous pouvez y entrer dès aujourd’hui, directement dans votre navigateur. Nous construisons aussi un tel monde pour vous.',
    'Wir haben eine ganze Stadt in 3D gebaut und einen Showroom für unsere eigenen Möbel. Sie können noch heute hineingehen, einfach im Browser. So eine Welt bauen wir auch für Sie.',
    'We built an entire city in 3D, and a showroom for our own furniture. You can walk in today, right in your browser. We can build a world like that for you too.'
  ),

  'home.zelf.kop': v('Wij doen dit elke dag voor onszelf.', 'Nous le faisons chaque jour pour nous-mêmes.', 'Wir machen das jeden Tag für uns selbst.', 'We do this for ourselves every day.'),
  'home.zelf.tekst': v(
    'E-Products Europe heeft {n} eigen webwinkels, met houten meubelen voor tuin en huis. We weten dus wat een film of een winkel moet doen: verkopen.',
    'E-Products Europe possède {n} boutiques en ligne, avec des meubles en bois pour le jardin et la maison. Nous savons donc ce qu’un film ou une boutique doit faire : vendre.',
    'E-Products Europe hat {n} eigene Online-Shops mit Holzmöbeln für Garten und Haus. Wir wissen also, was ein Film oder ein Shop leisten muss: verkaufen.',
    'E-Products Europe runs {n} web shops of its own, with wooden furniture for garden and home. So we know what a film or a shop has to do: sell.'
  ),
  'home.zelf.land': v('Zoekt u een tafel of een bank? Kies uw land.', 'Vous cherchez une table ou un banc ? Choisissez votre pays.', 'Suchen Sie einen Tisch oder eine Bank? Wählen Sie Ihr Land.', 'Looking for a table or a bench? Pick your country.'),
  'home.zelf.alle': v('Alle {n} winkels', 'Les {n} boutiques', 'Alle {n} Shops', 'All {n} shops'),

  // ─── werkwijze (start + reels) ───────────────────────────────────────────
  'werk.kop': v('Van uw foto naar uw film.', 'De votre photo à votre film.', 'Von Ihrem Foto zu Ihrem Film.', 'From your photo to your film.'),
  'werk.1.kop': v('U stuurt foto’s en een idee', 'Vous envoyez des photos et une idée', 'Sie schicken Fotos und eine Idee', 'You send photos and an idea'),
  'werk.1.tekst': v('Foto’s van uw product, uw zaak of uzelf. Gewone gsm-foto’s zijn goed. Nog geen idee? Dan stellen wij er een voor.', 'Des photos de votre produit, de votre commerce ou de vous-même. Des photos de smartphone suffisent. Pas encore d’idée ? Nous vous en proposons une.', 'Fotos von Ihrem Produkt, Ihrem Geschäft oder Ihnen selbst. Normale Handyfotos genügen. Noch keine Idee? Dann schlagen wir eine vor.', 'Photos of your product, your business or yourself. Ordinary phone photos are fine. No idea yet? We will suggest one.'),
  'werk.2.kop': v('Wij maken uw modellen', 'Nous créons vos modèles', 'Wir erstellen Ihre Modelle', 'We create your models'),
  'werk.2.tekst': v('Zo leert de computer hoe uw product of gezicht eruitziet. Dat doen we één keer. In elke volgende film gebruiken we ze opnieuw.', 'L’ordinateur apprend ainsi à quoi ressemble votre produit ou votre visage. Nous le faisons une seule fois, puis nous les réutilisons dans chaque film.', 'So lernt der Computer, wie Ihr Produkt oder Ihr Gesicht aussieht. Das machen wir einmal. In jedem weiteren Film verwenden wir sie wieder.', 'This teaches the computer what your product or face looks like. We do it once, then reuse them in every film that follows.'),
  'werk.3.kop': v('U keurt het idee goed', 'Vous validez l’idée', 'Sie geben die Idee frei', 'You approve the idea'),
  'werk.3.tekst': v('U ziet eerst het verhaal en een startbeeld. Pas na uw akkoord maken we de film.', 'Vous voyez d’abord l’histoire et une image de départ. Nous ne réalisons le film qu’après votre accord.', 'Sie sehen zuerst die Geschichte und ein Startbild. Erst nach Ihrem Okay machen wir den Film.', 'You first see the story and an opening image. We only make the film once you say yes.'),
  'werk.4.kop': v('U krijgt de film en post hem', 'Vous recevez le film et le publiez', 'Sie bekommen den Film und posten ihn', 'You get the film and post it'),
  'werk.4.tekst': v('Eén bestand dat u zo op uw eigen Instagram, Facebook, TikTok of YouTube zet.', 'Un seul fichier, à publier tel quel sur votre Instagram, Facebook, TikTok ou YouTube.', 'Eine Datei, die Sie direkt auf Ihr Instagram, Facebook, TikTok oder YouTube stellen.', 'One file that goes straight onto your own Instagram, Facebook, TikTok or YouTube.'),
  'werk.foto': v('De foto', 'La photo', 'Das Foto', 'The photo'),
  'werk.film': v('De film', 'Le film', 'Der Film', 'The film'),
  'werk.bijschrift': v('Dezelfde tafel, in een film door de vier seizoenen.', 'La même table, dans un film à travers les quatre saisons.', 'Derselbe Tisch, in einem Film durch die vier Jahreszeiten.', 'The same table, in a film through the four seasons.'),

  // ─── reels ───────────────────────────────────────────────────────────────
  'reels.titel': v('Reel laten maken voor uw bedrijf | E-Products Europe', 'Faire créer un reel pour votre entreprise | E-Products Europe', 'Reel erstellen lassen für Ihr Unternehmen | E-Products Europe', 'Reels made for your business | E-Products Europe'),
  'reels.meta': v('Laat een reel maken voor Instagram, Facebook of TikTok met uw eigen product, zaak of gezicht. Eerste reel € {eerste}, daarna € {prijs}, excl. btw. Of elke week een reel, vanaf € {weekprijs} per maand.', 'Faites créer un reel pour Instagram, Facebook ou TikTok avec votre produit, votre commerce ou votre visage. Premier reel {eerste} €, ensuite {prijs} €, hors TVA. Ou un reel par semaine, dès {weekprijs} € par mois.', 'Lassen Sie ein Reel für Instagram, Facebook oder TikTok erstellen, mit Ihrem Produkt, Geschäft oder Gesicht. Erstes Reel {eerste} €, danach {prijs} €, zzgl. MwSt. Oder jede Woche ein Reel, ab {weekprijs} € pro Monat.', 'Have a reel made for Instagram, Facebook or TikTok with your own product, business or face. First reel €{eerste}, then €{prijs}, excl. VAT. Or a reel every week, from €{weekprijs} per month.'),
  'reels.kop1': v('Een reel van uw zaak.', 'Un reel de votre entreprise.', 'Ein Reel von Ihrem Geschäft.', 'A reel of your business.'),
  'reels.lood': v(
    'Met uw product, uw zaak of uw eigen gezicht in de hoofdrol. U hoeft niet te filmen en niet te acteren: wij maken de film op basis van uw foto’s en uw idee.',
    'Avec votre produit, votre commerce ou votre propre visage dans le rôle principal. Vous n’avez ni à filmer ni à jouer : nous créons le film à partir de vos photos et de votre idée.',
    'Mit Ihrem Produkt, Ihrem Geschäft oder Ihrem eigenen Gesicht in der Hauptrolle. Sie müssen weder filmen noch schauspielern: Wir machen den Film aus Ihren Fotos und Ihrer Idee.',
    'With your product, your business or your own face in the lead. No filming, no acting: we make the film from your photos and your idea.'
  ),
  'reels.knop': v('Ik wil een reel', 'Je veux un reel', 'Ich möchte ein Reel', 'I want a reel'),
  'reels.knop2': v('Bekijk de voorbeelden', 'Voir les exemples', 'Beispiele ansehen', 'See the examples'),
  'reels.wall.kop': v('Kijk maar.', 'Jugez vous-même.', 'Sehen Sie selbst.', 'See for yourself.'),
  'reels.wall.tekst': v('Tik op een film om hem helemaal te zien, met geluid.', 'Touchez un film pour le voir en entier, avec le son.', 'Tippen Sie auf einen Film, um ihn ganz zu sehen, mit Ton.', 'Tap a film to watch it in full, with sound.'),
  'reels.klant': v('Voor een klant', 'Pour un client', 'Für einen Kunden', 'For a client'),
  'reel.speel': v('Speel “{titel}” af met geluid', 'Lire « {titel} » avec le son', '„{titel}“ mit Ton abspielen', 'Play “{titel}” with sound'),
  'reel.sluit': v('Sluiten', 'Fermer', 'Schließen', 'Close'),
  'reel.vorige': v('Vorige films', 'Films précédents', 'Vorherige Filme', 'Previous films'),
  'reel.volgende': v('Volgende films', 'Films suivants', 'Weitere Filme', 'Next films'),
  'reel.zoietsook': v('Zoiets wil ik ook', 'Je veux la même chose', 'So etwas möchte ich auch', 'I want something like this'),

  'aanbod.kop': v('Eén film, of elke week een.', 'Un film, ou un par semaine.', 'Ein Film, oder jede Woche einer.', 'One film, or one every week.'),
  'aanbod.reel.tekst': v('Om te proberen, of voor een actie, een opening of een feestdag.', 'Pour essayer, ou pour une promotion, une ouverture ou une fête.', 'Zum Ausprobieren oder für eine Aktion, eine Eröffnung oder einen Feiertag.', 'To try it out, or for an offer, an opening or a holiday.'),
  'aanbod.week.tekst': v('Voor wie gezien wil blijven, maar er zelf geen tijd voor heeft.', 'Pour rester visible sans y passer son temps.', 'Für alle, die sichtbar bleiben wollen, aber selbst keine Zeit dafür haben.', 'For those who want to stay visible but have no time for it themselves.'),
  'aanbod.reel.1': v('Film van {van} tot {tot} seconden, staand beeld, met geluid', 'Film de {van} à {tot} secondes, vertical, avec son', 'Film von {van} bis {tot} Sekunden, Hochformat, mit Ton', 'Film of {van} to {tot} seconds, upright, with sound'),
  'aanbod.reel.2': v('Bij uw eerste reel: tot {modellen} modellen van uw producten of mensen', 'Avec votre premier reel : jusqu’à {modellen} modèles de vos produits ou personnes', 'Beim ersten Reel: bis zu {modellen} Modelle Ihrer Produkte oder Personen', 'With your first reel: up to {modellen} models of your products or people'),
  'aanbod.reel.3': v('U keurt het idee goed voor we beginnen', 'Vous validez l’idée avant que nous commencions', 'Sie geben die Idee frei, bevor wir anfangen', 'You approve the idea before we start'),
  'aanbod.reel.4': v('Eén ronde bijsturen inbegrepen, een extra ronde € {rondeprijs}', 'Une série de retouches incluse, une série en plus {rondeprijs} €', 'Eine Korrekturrunde inklusive, jede weitere {rondeprijs} €', 'One round of changes included, an extra round €{rondeprijs}'),
  'aanbod.reel.5': v('Mp4-bestand van {breed} × {hoog} pixels', 'Fichier mp4 de {breed} × {hoog} pixels', 'Mp4-Datei mit {breed} × {hoog} Pixeln', 'Mp4 file of {breed} × {hoog} pixels'),
  'aanbod.reel.6': v('Elke volgende reel € {prijs}, met die modellen', 'Chaque reel suivant {prijs} €, avec ces modèles', 'Jedes weitere Reel {prijs} €, mit diesen Modellen', 'Every next reel €{prijs}, using those models'),
  'aanbod.week.1': v('{weekreels} nieuwe reels per maand, met uw eigen modellen', '{weekreels} nouveaux reels par mois, avec vos propres modèles', '{weekreels} neue Reels pro Monat, mit Ihren eigenen Modellen', '{weekreels} new reels a month, using your own models'),
  'aanbod.week.2': v('Posten inbegrepen: op uw Instagram, Facebook of andere kanalen', 'Publication incluse : sur votre Instagram, Facebook ou autres comptes', 'Posten inklusive: auf Ihrem Instagram, Facebook oder anderen Kanälen', 'Posting included: on your Instagram, Facebook or other channels'),
  'aanbod.week.3': v('U ziet elke film vooraf, er gaat niets online zonder uw ja', 'Vous voyez chaque film à l’avance, rien n’est publié sans votre accord', 'Sie sehen jeden Film vorab, nichts geht ohne Ihr Ja online', 'You see every film first, nothing goes live without your yes'),
  'aanbod.week.4': v('Uw kanalen blijven van u', 'Vos comptes restent les vôtres', 'Ihre Kanäle bleiben Ihre', 'Your channels stay yours'),
  'aanbod.week.5': v('Voor minstens {weekmaanden} maanden, daarna maandelijks op te zeggen', 'Pour {weekmaanden} mois minimum, ensuite résiliable chaque mois', 'Mindestens {weekmaanden} Monate, danach monatlich kündbar', 'For at least {weekmaanden} months, after that you can stop any month'),
  'aanbod.week.knop': v('Vraag uw prijs', 'Demander un prix', 'Preis anfragen', 'Ask for a price'),

  'bij.kop': v('En als er iets niet klopt?', 'Et si quelque chose ne va pas ?', 'Und wenn etwas nicht stimmt?', 'And if something is not right?'),
  'bij.lood': v(
    'Omdat u eerst het idee en een startbeeld goedkeurt, zit de film meestal meteen goed. Klopt er toch iets niet, dan lossen we dat snel op.',
    'Comme vous validez d’abord l’idée et une image de départ, le film est généralement bon du premier coup. Si quelque chose ne va pas malgré tout, nous le corrigeons rapidement.',
    'Weil Sie zuerst die Idee und ein Startbild freigeben, passt der Film meistens auf Anhieb. Stimmt doch einmal etwas nicht, beheben wir das schnell.',
    'Because you approve the idea and an opening image first, the film is usually right the first time. If something is still not right, we fix it quickly.'
  ),
  'bij.1.kop': v('Een fout van ons', 'Une erreur de notre part', 'Ein Fehler von uns', 'Our mistake'),
  'bij.1.tekst': v('Een verkeerd logo, een schrijffout, een product dat er anders uitziet dan het uwe.', 'Un mauvais logo, une faute d’orthographe, un produit qui ne ressemble pas au vôtre.', 'Ein falsches Logo, ein Schreibfehler, ein Produkt, das anders aussieht als Ihres.', 'A wrong logo, a spelling mistake, a product that does not look like yours.'),
  'bij.1.wat': v('Herstellen we altijd gratis', 'Toujours corrigée gratuitement', 'Beheben wir immer kostenlos', 'Always fixed free of charge'),
  'bij.2.kop': v('Toch liever iets anders', 'Un détail à changer', 'Doch lieber etwas anders', 'You would like a change'),
  'bij.2.tekst': v('Andere muziek, een andere slotzin, een scène die korter mag. U verzamelt alles in één bericht, binnen {dagen} dagen.', 'Une autre musique, une autre phrase de fin, une scène plus courte. Vous rassemblez tout dans un seul message, sous {dagen} jours.', 'Andere Musik, ein anderer Schlusssatz, eine kürzere Szene. Sie sammeln alles in einer Nachricht, innerhalb von {dagen} Tagen.', 'Different music, another closing line, a shorter scene. You put everything in one message, within {dagen} days.'),
  'bij.2.wat': v('Eén ronde inbegrepen, een extra ronde € {rondeprijs}', 'Une série incluse, une série en plus {rondeprijs} €', 'Eine Runde inklusive, jede weitere {rondeprijs} €', 'One round included, an extra round €{rondeprijs}'),
  'bij.3.kop': v('Een heel ander idee', 'Une tout autre idée', 'Eine ganz andere Idee', 'A whole new idea'),
  'bij.3.tekst': v('Een nieuw verhaal, een andere plek of andere mensen. De modellen die we al maakten, gebruiken we gewoon opnieuw.', 'Une nouvelle histoire, un autre lieu ou d’autres personnes. Nous réutilisons simplement les modèles déjà créés.', 'Eine neue Geschichte, ein anderer Ort oder andere Menschen. Die vorhandenen Modelle verwenden wir einfach wieder.', 'A new story, another place or other people. We simply reuse the models we already made.'),
  'bij.3.wat': v('Een nieuwe reel, € {prijs}', 'Un nouveau reel, {prijs} €', 'Ein neues Reel, {prijs} €', 'A new reel, €{prijs}'),
  'bij.voet': v('Alles staat rustig uitgeschreven in de', 'Tout est expliqué en détail dans les', 'Alles steht ausführlich in den', 'It is all set out in the'),

  'faq.kop': v('Goed om te weten', 'Bon à savoir', 'Gut zu wissen', 'Good to know'),
  'faq.0.v': v('Waarom kost de eerste reel meer?', 'Pourquoi le premier reel coûte-t-il plus cher ?', 'Warum kostet das erste Reel mehr?', 'Why does the first reel cost more?'),
  'faq.0.a': v('Omdat we dan eerst uw modellen maken: de computer leert hoe uw product of gezicht eruitziet. Dat is het meeste werk en we doen het één keer. Elke volgende reel kost € {prijs}.', 'Parce que nous créons d’abord vos modèles : l’ordinateur apprend à quoi ressemble votre produit ou votre visage. C’est le plus gros du travail et nous ne le faisons qu’une fois. Chaque reel suivant coûte {prijs} €.', 'Weil wir dann zuerst Ihre Modelle erstellen: Der Computer lernt, wie Ihr Produkt oder Ihr Gesicht aussieht. Das ist die meiste Arbeit, und wir machen sie nur einmal. Jedes weitere Reel kostet {prijs} €.', 'Because we create your models first: the computer learns what your product or face looks like. That is most of the work, and we only do it once. Every reel after that costs €{prijs}.'),
  'faq.1.v': v('Is dat echt gefilmd?', 'Est-ce vraiment filmé ?', 'Ist das echt gefilmt?', 'Is this really filmed?'),
  'faq.1.a': v('Nee. We maken de films met AI, op basis van echte foto’s van echte mensen en producten. Bij het posten hoort daarom het AI-label van Instagram, Facebook of TikTok. Wij zeggen u waar u dat aanzet.', 'Non. Nous créons les films avec l’IA, à partir de vraies photos de vraies personnes et de vrais produits. C’est pourquoi il faut activer le label IA d’Instagram, Facebook ou TikTok lors de la publication. Nous vous montrons où.', 'Nein. Wir machen die Filme mit KI, auf Basis echter Fotos von echten Menschen und Produkten. Beim Posten gehört deshalb das KI-Label von Instagram, Facebook oder TikTok dazu. Wir zeigen Ihnen, wo Sie es einschalten.', 'No. We make the films with AI, based on real photos of real people and products. So when you post, you switch on the AI label in Instagram, Facebook or TikTok. We show you where.'),
  'faq.2.v': v('Mag mijn personeel of mijn klant erin?', 'Mon personnel ou un client peut-il y figurer ?', 'Dürfen meine Mitarbeiter oder Kunden vorkommen?', 'Can my staff or a customer be in it?'),
  'faq.2.a': v('Ja, als die persoon het zelf goed vindt. Bij kinderen vragen we het akkoord van de ouders. Zonder toestemming maken we de film niet.', 'Oui, si cette personne est d’accord. Pour les enfants, il nous faut l’accord des parents. Sans autorisation, nous ne faisons pas le film.', 'Ja, wenn die Person selbst einverstanden ist. Bei Kindern brauchen wir das Einverständnis der Eltern. Ohne Zustimmung machen wir den Film nicht.', 'Yes, if that person agrees. For children we need the parents’ consent. Without permission we do not make the film.'),
  'faq.3.v': v('Wat gebeurt er met mijn foto’s?', 'Que deviennent mes photos ?', 'Was passiert mit meinen Fotos?', 'What happens to my photos?'),
  'faq.3.a': v('We gebruiken ze alleen voor uw films. Wilt u stoppen, dan wissen we ze zodra u dat vraagt.', 'Nous les utilisons uniquement pour vos films. Si vous arrêtez, nous les supprimons dès que vous le demandez.', 'Wir verwenden sie nur für Ihre Filme. Möchten Sie aufhören, löschen wir sie, sobald Sie darum bitten.', 'We only use them for your films. If you want to stop, we delete them as soon as you ask.'),
  'faq.4.v': v('Van wie is de film?', 'À qui appartient le film ?', 'Wem gehört der Film?', 'Who owns the film?'),
  'faq.4.a': v('U mag hem na betaling overal en zo lang u wilt gebruiken, ook in advertenties.', 'Après paiement, vous pouvez l’utiliser partout et aussi longtemps que vous le souhaitez, y compris en publicité.', 'Nach der Zahlung dürfen Sie ihn überall und so lange Sie möchten verwenden, auch in Anzeigen.', 'Once paid, you can use it anywhere and for as long as you like, ads included.'),
  'faq.5.v': v('Kan het ook in een andere taal of een ander formaat?', 'Est-ce possible dans une autre langue ou un autre format ?', 'Geht das auch in einer anderen Sprache oder einem anderen Format?', 'Can I have another language or format?'),
  'faq.5.a': v('Ja. Nederlands, Frans, Duits en Engels doen we zelf. Liggend beeld, grotere beelden of een langere film kunnen ook: vraag het erbij, dan krijgt u vooraf een prijs.', 'Oui. Nous travaillons en néerlandais, français, allemand et anglais. Un format horizontal, une plus grande image ou un film plus long sont possibles : demandez-le et vous recevez le prix à l’avance.', 'Ja. Niederländisch, Französisch, Deutsch und Englisch machen wir selbst. Querformat, größere Bilder oder ein längerer Film sind auch möglich: Fragen Sie danach, Sie erhalten den Preis vorab.', 'Yes. We work in Dutch, French, German and English. Landscape, larger images or a longer film are possible too: just ask, and you will get the price up front.'),

  // ─── 3D-werelden ─────────────────────────────────────────────────────────
  'wereld.titel': v(
    '3D-showroom of virtuele winkel laten bouwen | E-Products Europe',
    'Showroom virtuel et boutique 3D sur mesure | E-Products Europe',
    'Virtueller Showroom und 3D-Shop nach Maß | E-Products Europe',
    'Virtual showroom and 3D shop, built for you | E-Products Europe'
  ),
  'wereld.meta': v(
    'Laat een 3D-winkel, virtuele showroom of hele 3D-wereld bouwen. In onze stad we-kopen.be of volledig van u alleen, op uw eigen website. Voor bedrijven in België, Nederland, Duitsland en Frankrijk.',
    'Faites construire une boutique 3D, un showroom virtuel ou tout un monde en 3D. Dans notre ville we-kopen.be ou rien que pour vous, sur votre propre site. Belgique, France, Allemagne, Pays-Bas.',
    'Lassen Sie einen 3D-Shop, einen virtuellen Showroom oder eine ganze 3D-Welt bauen. In unserer Stadt we-kopen.be oder ganz für Sie allein, auf Ihrer eigenen Website. Für DE, BE, NL und FR.',
    'Have a 3D shop, a virtual showroom or a whole 3D world built. In our city we-kopen.be or entirely your own, on your own website. For businesses in Belgium, the Netherlands, Germany and France.'
  ),
  'wereld.kop': v('Laat uw klant binnenlopen, van waar dan ook.', 'Faites entrer vos clients, où qu’ils soient.', 'Lassen Sie Ihre Kunden eintreten, egal wo sie sind.', 'Let your customers walk in, wherever they are.'),
  'wereld.lood': v(
    'Wij bouwen winkels, toonzalen en hele straten in 3D. Ze openen gewoon in de browser, op gsm en computer. Uw klant wandelt rond, bekijkt uw producten van dichtbij en klikt door.',
    'Nous construisons des boutiques, des showrooms et des rues entières en 3D. Ils s’ouvrent dans le navigateur, sur smartphone et ordinateur. Votre client se promène, regarde vos produits de près et clique.',
    'Wir bauen Läden, Showrooms und ganze Straßen in 3D. Sie öffnen sich einfach im Browser, auf Handy und Computer. Ihre Kunden gehen umher, sehen sich Ihre Produkte aus der Nähe an und klicken weiter.',
    'We build shops, showrooms and whole streets in 3D. They open right in the browser, on phone and computer. Your customer walks around, looks at your products up close and clicks through.'
  ),
  'wereld.knop': v('Ik wil een 3D-wereld', 'Je veux un monde 3D', 'Ich möchte eine 3D-Welt', 'I want a 3D world'),
  'wereld.probeer': v('Loop zelf een winkel binnen', 'Entrez vous-même dans une boutique', 'Selbst einen Laden betreten', 'Walk into a shop yourself'),
  'wereld.keuze.kop': v('In onze stad, of helemaal van u.', 'Dans notre ville, ou rien qu’à vous.', 'In unserer Stadt oder ganz für Sie.', 'In our city, or all your own.'),
  'wereld.stad.kop': v('Een pand in onze stad', 'Un immeuble dans notre ville', 'Ein Haus in unserer Stadt', 'A building in our city'),
  'wereld.stad.tekst': v(
    'In we-kopen.be staan 162 panden rond de markt, het water en de burcht. U kiest er een, wij geven het uw naam en stijl. Wie in de stad rondloopt, komt ook bij u voorbij.',
    'À we-kopen.be, 162 immeubles entourent la place, l’eau et le château. Vous en choisissez un, nous lui donnons votre nom et votre style. Ceux qui visitent la ville passent aussi devant chez vous.',
    'In we-kopen.be stehen 162 Häuser rund um Markt, Wasser und Burg. Sie wählen eines aus, wir geben ihm Ihren Namen und Ihren Stil. Wer durch die Stadt geht, kommt auch bei Ihnen vorbei.',
    'We-kopen.be has 162 buildings around the market, the water and the castle. You choose one, we give it your name and style. Anyone exploring the city passes your door too.'
  ),
  'wereld.stad.1': v('Uw producten in de winkel, met naam en prijs', 'Vos produits en boutique, avec nom et prix', 'Ihre Produkte im Laden, mit Name und Preis', 'Your products in the shop, with name and price'),
  'wereld.stad.2': v('Bestellen gebeurt in uw eigen webwinkel', 'La commande se fait dans votre propre boutique en ligne', 'Bestellt wird in Ihrem eigenen Online-Shop', 'Orders are placed in your own web shop'),
  'wereld.stad.3': v('Werkt met Shopify, WooCommerce en Lightspeed', 'Fonctionne avec Shopify, WooCommerce et Lightspeed', 'Funktioniert mit Shopify, WooCommerce und Lightspeed', 'Works with Shopify, WooCommerce and Lightspeed'),
  'wereld.stad.knop': v('Naar we-kopen.be', 'Vers we-kopen.be', 'Zu we-kopen.be', 'Visit we-kopen.be'),
  'wereld.stad.prijs': v('Etalage met 5 producten', 'Vitrine avec 5 produits', 'Schaufenster mit 5 Produkten', 'Shop window with 5 products'),
  'wereld.eigen.kop': v('Een wereld van u alleen', 'Un monde rien qu’à vous', 'Eine Welt ganz für Sie', 'A world of your own'),
  'wereld.eigen.tekst': v(
    'Niet gekoppeld aan onze stad, wel op uw eigen website. Een toonzaal, een feestzaal, een beursstand of een heel dorp: wij bouwen wat bij uw zaak past. Onze eigen toonzaal is er zo een.',
    'Indépendant de notre ville, sur votre propre site. Un showroom, une salle de fête, un stand ou tout un village : nous construisons ce qui vous convient. Notre propre showroom en est un exemple.',
    'Nicht an unsere Stadt gebunden, sondern auf Ihrer eigenen Website. Ein Showroom, ein Festsaal, ein Messestand oder ein ganzes Dorf: Wir bauen, was zu Ihnen passt. Unser eigener Showroom ist so einer.',
    'Not tied to our city, but on your own website. A showroom, a party venue, a trade-fair stand or a whole village: we build what suits your business. Our own showroom is one of them.'
  ),
  'wereld.eigen.1': v('Uw eigen gebouw, kleuren en sfeer', 'Votre bâtiment, vos couleurs, votre ambiance', 'Ihr eigenes Gebäude, Ihre Farben, Ihre Stimmung', 'Your own building, colours and mood'),
  'wereld.eigen.2': v('Uw producten in 3D, op ware grootte', 'Vos produits en 3D, en taille réelle', 'Ihre Produkte in 3D, in echter Größe', 'Your products in 3D, at real size'),
  'wereld.eigen.3': v('In het Nederlands, Frans, Duits of Engels', 'En français, néerlandais, allemand ou anglais', 'Auf Deutsch, Niederländisch, Französisch oder Englisch', 'In English, Dutch, French or German'),
  'wereld.eigen.knop': v('Bezoek onze toonzaal in 3D', 'Visiter notre showroom 3D', 'Unseren 3D-Showroom besuchen', 'Visit our 3D showroom'),
  'wereld.voor.kop': v('Waar het goed voor is', 'À quoi cela sert', 'Wofür das gut ist', 'What it is good for'),
  'wereld.voor.1': v('Meubelen, keukens of machines tonen die te groot zijn om mee te nemen', 'Montrer des meubles, des cuisines ou des machines trop grands à transporter', 'Möbel, Küchen oder Maschinen zeigen, die zu groß zum Mitnehmen sind', 'Showing furniture, kitchens or machines too big to bring along'),
  'wereld.voor.2': v('Een feestzaal of vakantiewoning laten bezoeken voor iemand boekt', 'Faire visiter une salle de fête ou un gîte avant la réservation', 'Einen Festsaal oder ein Ferienhaus vor der Buchung zeigen', 'Letting people visit a venue or holiday home before they book'),
  'wereld.voor.3': v('Een beursstand die na de beurs gewoon open blijft', 'Un stand qui reste ouvert après le salon', 'Ein Messestand, der nach der Messe einfach offen bleibt', 'A trade-fair stand that simply stays open after the fair'),
  'wereld.voor.4': v('Een gebouw tonen dat er nog niet staat', 'Montrer un bâtiment qui n’existe pas encore', 'Ein Gebäude zeigen, das es noch nicht gibt', 'Showing a building that does not exist yet'),
  'wereld.stappen.kop': v('Zo bouwen we samen', 'Comment nous construisons ensemble', 'So bauen wir gemeinsam', 'How we build it together'),
  'wereld.s1.kop': v('U vertelt wat u wilt tonen', 'Vous dites ce que vous voulez montrer', 'Sie sagen, was Sie zeigen möchten', 'You tell us what to show'),
  'wereld.s1.tekst': v('Een paar foto’s, een plan of het adres van uw webwinkel is genoeg om te starten.', 'Quelques photos, un plan ou l’adresse de votre boutique suffisent pour commencer.', 'Ein paar Fotos, ein Plan oder die Adresse Ihres Shops genügen für den Anfang.', 'A few photos, a floor plan or your web shop address is enough to start.'),
  'wereld.s2.kop': v('U krijgt een voorstel met prijs', 'Vous recevez une proposition avec prix', 'Sie bekommen einen Vorschlag mit Preis', 'You get a proposal with a price'),
  'wereld.s2.tekst': v('Met een eerste beeld van de ruimte en een datum. U beslist pas daarna.', 'Avec une première image de l’espace et une date. Vous décidez ensuite.', 'Mit einem ersten Bild des Raums und einem Termin. Erst danach entscheiden Sie.', 'With a first image of the space and a date. Only then do you decide.'),
  'wereld.s3.kop': v('Wij bouwen, u kijkt mee', 'Nous construisons, vous suivez', 'Wir bauen, Sie schauen mit', 'We build, you look along'),
  'wereld.s3.tekst': v('U wandelt tussendoor zelf rond en zegt wat anders moet.', 'Vous vous y promenez en cours de route et dites ce qui doit changer.', 'Sie gehen zwischendurch selbst hindurch und sagen, was anders sein soll.', 'You walk through it along the way and say what should change.'),
  'wereld.s4.kop': v('De deuren gaan open', 'Les portes s’ouvrent', 'Die Türen gehen auf', 'The doors open'),
  'wereld.s4.tekst': v('U krijgt een link voor uw website, uw mails en uw sociale media.', 'Vous recevez un lien pour votre site, vos e-mails et vos réseaux sociaux.', 'Sie bekommen einen Link für Ihre Website, Ihre E-Mails und Ihre Social-Media-Kanäle.', 'You get a link for your website, your emails and your social media.'),
  'wereld.alt.stad': v('Een straat langs het water in onze 3D-stad, met een groene winkel', 'Une rue au bord de l’eau dans notre ville 3D, avec une boutique verte', 'Eine Straße am Wasser in unserer 3D-Stadt, mit einem grünen Laden', 'A waterside street in our 3D city, with a green shop'),
  'wereld.alt.showroom': v('Onze 3D-toonzaal: een rond gebouw met houten gevel', 'Notre showroom 3D : un bâtiment rond à façade en bois', 'Unser 3D-Showroom: ein rundes Gebäude mit Holzfassade', 'Our 3D showroom: a round building with a wooden facade'),
  'wereld.alt.binnen': v('Het interieur van een 3D-winkel met meubelen', 'L’intérieur d’une boutique 3D avec des meubles', 'Das Innere eines 3D-Ladens mit Möbeln', 'The inside of a 3D shop with furniture'),
  'wereld.alt.plein': v('Het marktplein van de 3D-stad', 'La grand-place de la ville 3D', 'Der Marktplatz der 3D-Stadt', 'The market square of the 3D city'),
  'wereld.alt.rei': v('Een straatje langs het water in de 3D-stad', 'Une ruelle le long de l’eau dans la ville 3D', 'Eine Gasse am Wasser in der 3D-Stadt', 'A lane along the water in the 3D city'),
  'wereld.alt.schip': v('Een zeilschip aan de kaai van de 3D-stad', 'Un voilier au quai de la ville 3D', 'Ein Segelschiff am Kai der 3D-Stadt', 'A sailing ship at the quay of the 3D city'),
  'wereld.alt.hal': v('De waterhalle in de 3D-stad', 'La halle sur l’eau dans la ville 3D', 'Die Wasserhalle in der 3D-Stadt', 'The water hall in the 3D city'),
  'wereld.alt.tuin': v('De binnentuin van onze 3D-toonzaal, met een boom onder een ronde lichtkoepel', 'Le jardin intérieur de notre showroom 3D, avec un arbre sous une verrière ronde', 'Der Innengarten unseres 3D-Showrooms, mit einem Baum unter einer runden Lichtkuppel', 'The indoor garden of our 3D showroom, with a tree under a round skylight'),

  // ─── kort formulier + contact ────────────────────────────────────────────
  'vraag.kop': v('Vertel ons wat u zoekt.', 'Dites-nous ce que vous cherchez.', 'Sagen Sie uns, was Sie suchen.', 'Tell us what you are looking for.'),
  'vraag.kop.reel': v('Vertel ons uw idee.', 'Racontez-nous votre idée.', 'Erzählen Sie uns Ihre Idee.', 'Tell us your idea.'),
  'vraag.kop.wereld': v('Wat wilt u tonen?', 'Que voulez-vous montrer ?', 'Was möchten Sie zeigen?', 'What do you want to show?'),
  'vraag.lood': v('U krijgt antwoord binnen {uur} uur, ook in het weekend. Een vraag stellen kost niets en u zit nergens aan vast.', 'Vous recevez une réponse sous {uur} heures, même le week-end. Poser une question est gratuit et ne vous engage à rien.', 'Sie erhalten innerhalb von {uur} Stunden eine Antwort, auch am Wochenende. Fragen kostet nichts und verpflichtet Sie zu nichts.', 'You will get an answer within {uur} hours, weekends included. Asking is free and commits you to nothing.'),
  'vraag.waarover': v('Waarover gaat het?', 'De quoi s’agit-il ?', 'Worum geht es?', 'What is it about?'),
  'vraag.bericht': v('Uw vraag of idee', 'Votre question ou idée', 'Ihre Frage oder Idee', 'Your question or idea'),
  'vraag.bericht.vb': v('Bijvoorbeeld: ik heb een bakkerij en wil een grappig filmpje voor Pasen.', 'Par exemple : j’ai une boulangerie et je voudrais un film drôle pour Pâques.', 'Zum Beispiel: Ich habe eine Bäckerei und möchte einen lustigen Film zu Ostern.', 'For example: I run a bakery and would like a funny film for Easter.'),
  'vraag.bericht.vb.wereld': v('Bijvoorbeeld: ik verkoop keukens en wil dat klanten er thuis al door wandelen.', 'Par exemple : je vends des cuisines et je voudrais que mes clients s’y promènent depuis chez eux.', 'Zum Beispiel: Ich verkaufe Küchen und möchte, dass Kunden schon zu Hause hindurchgehen können.', 'For example: I sell kitchens and want customers to walk through them from home.'),
  'vraag.naam': v('Uw naam', 'Votre nom', 'Ihr Name', 'Your name'),
  'vraag.email': v('Uw e-mailadres', 'Votre adresse e-mail', 'Ihre E-Mail-Adresse', 'Your email address'),
  'vraag.bedrijf': v('Uw bedrijf of website', 'Votre entreprise ou site web', 'Ihre Firma oder Website', 'Your company or website'),
  'vraag.land': v('Land', 'Pays', 'Land', 'Country'),
  'vraag.land.kies': v('Kies uw land', 'Choisissez votre pays', 'Land wählen', 'Choose your country'),
  'vraag.land.ander': v('Een ander land', 'Un autre pays', 'Ein anderes Land', 'Another country'),
  'vraag.magleeg': v('mag leeg', 'facultatif', 'optional', 'optional'),
  'vraag.verstuur': v('Verstuur mijn vraag', 'Envoyer ma question', 'Frage absenden', 'Send my question'),
  'vraag.onder': v('Foto’s stuurt u straks gewoon mee als antwoord op onze mail. Liever meteen mailen?', 'Vous enverrez vos photos en répondant simplement à notre e-mail. Vous préférez écrire tout de suite ?', 'Fotos schicken Sie später einfach als Antwort auf unsere E-Mail. Lieber gleich schreiben?', 'You can send photos later by simply replying to our email. Prefer to write right away?'),
  'vraag.privacy': v('We gebruiken uw gegevens alleen om u te antwoorden.', 'Nous utilisons vos données uniquement pour vous répondre.', 'Wir verwenden Ihre Daten nur, um Ihnen zu antworten.', 'We only use your details to answer you.'),
  'vraag.meubelhint': v('Een offerte voor meubelen op naam van uw organisatie? Dan gaat het sneller via het', 'Un devis de meubles au nom de votre organisation ? C’est plus rapide via le', 'Ein Möbelangebot auf den Namen Ihrer Organisation? Schneller geht es über das', 'A furniture quote in your organisation’s name? It is quicker through the'),
  'vraag.meubelhint.link': v('offerteformulier', 'formulaire de devis', 'Angebotsformular', 'quote form'),
  'vraag.gelukt.kop': v('Uw vraag is aangekomen.', 'Votre question est bien arrivée.', 'Ihre Frage ist angekommen.', 'Your question has arrived.'),
  'vraag.gelukt.tekst': v('Dank u. We antwoorden binnen {uur} uur op {email}. Uw nummer is {nummer}.', 'Merci. Nous répondons sous {uur} heures à {email}. Votre numéro est {nummer}.', 'Vielen Dank. Wir antworten innerhalb von {uur} Stunden an {email}. Ihre Nummer ist {nummer}.', 'Thank you. We will reply to {email} within {uur} hours. Your number is {nummer}.'),
  'vraag.fout.leeg': v('Vul nog in:', 'Il manque encore :', 'Bitte noch ausfüllen:', 'Please fill in:'),

  'contact.titel': v('Contact | E-Products Europe', 'Contact | E-Products Europe', 'Kontakt | E-Products Europe', 'Contact | E-Products Europe'),
  'contact.meta': v(
    'Een vraag over een reel, een 3D-wereld, een webwinkel of houten meubelen? Drie velden invullen volstaat. Antwoord binnen {uur} uur, ook in het weekend.',
    'Une question sur un reel, un monde 3D, une boutique en ligne ou des meubles en bois ? Trois champs suffisent. Réponse sous {uur} heures, même le week-end.',
    'Eine Frage zu einem Reel, einer 3D-Welt, einem Online-Shop oder Holzmöbeln? Drei Felder genügen. Antwort innerhalb von {uur} Stunden, auch am Wochenende.',
    'A question about a reel, a 3D world, a web shop or wooden furniture? Three fields are enough. Reply within {uur} hours, weekends included.'
  ),
  'contact.kop': v('Stel uw vraag.', 'Posez votre question.', 'Stellen Sie Ihre Frage.', 'Ask your question.'),
  'contact.mail.kop': v('Liever mailen', 'Par e-mail', 'Lieber per E-Mail', 'Prefer email'),
  'contact.mail.tekst': v('Foto’s en documenten mogen er meteen bij.', 'Vous pouvez joindre photos et documents.', 'Fotos und Dokumente können Sie gleich anhängen.', 'Feel free to attach photos and documents.'),
  'contact.offerte.kop': v('Offerte voor meubelen', 'Devis pour des meubles', 'Angebot für Möbel', 'Quote for furniture'),
  'contact.offerte.tekst': v('Voor gemeenten, scholen, verenigingen en bedrijven, op naam van uw organisatie.', 'Pour communes, écoles, associations et entreprises, au nom de votre organisation.', 'Für Gemeinden, Schulen, Vereine und Unternehmen, auf den Namen Ihrer Organisation.', 'For councils, schools, associations and companies, in your organisation’s name.'),
  'contact.bestelling.kop': v('Vraag over een bestelling', 'Question sur une commande', 'Frage zu einer Bestellung', 'Question about an order'),
  'contact.bestelling.tekst': v('Mail ons met uw bestelnummer, dan vinden we ze meteen terug.', 'Écrivez-nous avec votre numéro de commande, nous la retrouvons tout de suite.', 'Schreiben Sie uns mit Ihrer Bestellnummer, dann finden wir sie sofort.', 'Email us your order number and we will find it straight away.'),
  'contact.firma.kop': v('Wie u antwoordt', 'Qui vous répond', 'Wer Ihnen antwortet', 'Who answers you'),

  // ─── pagina's met tekst ──────────────────────────────────────────────────
  'vw.titel': v('Voorwaarden voor reels en 3D-werelden | E-Products Europe', 'Conditions pour reels et mondes 3D | E-Products Europe', 'Bedingungen für Reels und 3D-Welten | E-Products Europe', 'Terms for reels and 3D worlds | E-Products Europe'),
  'vw.meta': v('Wat u krijgt, hoe we bijsturen, wat het kost en wie waarvoor instaat: de voorwaarden voor reels, posten en 3D-werelden.', 'Ce que vous recevez, comment nous corrigeons, le prix et les responsabilités : les conditions pour reels, publications et mondes 3D.', 'Was Sie bekommen, wie wir korrigieren, was es kostet und wer wofür einsteht: die Bedingungen für Reels, Posten und 3D-Welten.', 'What you get, how we handle changes, what it costs and who is responsible for what: the terms for reels, posting and 3D worlds.'),
  'vw.kop': v('Duidelijke afspraken.', 'Des accords clairs.', 'Klare Absprachen.', 'Clear agreements.'),
  'vw.lood': v('Deze voorwaarden gelden voor reels, posten op sociale media, 3D-werelden en websites. Voor meubelen gelden de voorwaarden van de winkel waar u bestelt.', 'Ces conditions valent pour les reels, les publications, les mondes 3D et les sites web. Pour les meubles, ce sont celles de la boutique où vous commandez.', 'Diese Bedingungen gelten für Reels, das Posten in sozialen Medien, 3D-Welten und Websites. Für Möbel gelten die Bedingungen des Shops, in dem Sie bestellen.', 'These terms apply to reels, social media posting, 3D worlds and websites. Furniture falls under the terms of the shop you order from.'),
  'vw.kort': v('In het kort', 'En bref', 'Kurz gesagt', 'In short'),
  'vw.versie': v('Versie van {datum}. Bij verschil tussen de talen geldt de Nederlandse tekst.', 'Version du {datum}. En cas de différence entre les langues, le texte néerlandais prévaut.', 'Fassung vom {datum}. Bei Abweichungen zwischen den Sprachen gilt der niederländische Text.', 'Version of {datum}. If the language versions differ, the Dutch text applies.'),
  'pv.titel': v('Privacy | E-Products Europe', 'Vie privée | E-Products Europe', 'Datenschutz | E-Products Europe', 'Privacy | E-Products Europe'),
  'pv.meta': v('Welke gegevens en foto’s we van u bewaren, waarvoor, hoe lang en hoe u ze laat wissen.', 'Quelles données et photos nous conservons, pourquoi, combien de temps et comment les faire effacer.', 'Welche Daten und Fotos wir speichern, wofür, wie lange und wie Sie sie löschen lassen.', 'Which details and photos we keep, why, for how long and how to have them deleted.'),
  'pv.kop': v('Uw gegevens en foto’s.', 'Vos données et photos.', 'Ihre Daten und Fotos.', 'Your details and photos.'),
  'pv.lood': v('We bewaren zo weinig mogelijk en verkopen niets door.', 'Nous conservons le moins possible et ne revendons rien.', 'Wir speichern so wenig wie möglich und verkaufen nichts weiter.', 'We keep as little as possible and never sell anything on.'),
};
