// Voorwaarden voor diensten + privacy, in vier talen. De Nederlandse tekst is de bron.
// Cijfers tussen accolades komen uit data/diensten.json ({prijs}, {eerste}, {rondeprijs} en {weekprijs} worden bedragen).
// Een alinea is een tekst; een lijst is een array. Wijzig je iets, zet dan ook VERSIE op vandaag.
// LET OP: opgesteld zonder jurist. Laten nalezen voor ze online gaan.
export const VERSIE = '2027-01-01';

export const VOORWAARDEN = {
  nl: {
    kort: [
      'Uw eerste reel kost {eerste}, elke volgende {prijs}, excl. btw: staand beeld, {breed} × {hoog} pixels, {van} tot {tot} seconden.',
      'Elke week een reel kan vanaf {weekprijs} per maand, voor minstens {weekmaanden} maanden.',
      'U keurt eerst het idee goed. Daarna maken we de film.',
      'Fouten van ons herstellen we gratis. Daarnaast is één ronde bijsturen inbegrepen, binnen {dagen} dagen. Een extra ronde kost {rondeprijs}.',
      'Een ander idee is een nieuwe reel.',
      'Na betaling mag u de film overal en zo lang u wilt gebruiken.',
      'Wie herkenbaar in beeld komt, moet daarmee akkoord zijn. Dat regelt u.',
    ],
    artikels: [
      { kop: 'Wie wij zijn en waarvoor dit geldt', tekst: [
        'Deze diensten worden geleverd door E-Products Europe BV, Patijntjestraat 107, 9000 Gent, België, ondernemingsnummer en btw BE 0500.621.156, RPR Gent, support@e-woodproducts.com. Dat geldt ook voor klanten in Nederland, Duitsland en Frankrijk.',
        'Onze diensten zijn bedoeld voor ondernemingen, verenigingen en besturen. Aanvaardt u een voorstel, dan aanvaardt u ook deze voorwaarden. Uw eigen voorwaarden gelden alleen als wij dat schriftelijk bevestigen.',
      ] },
      { kop: 'Prijs en bestellen', tekst: [
        'Uw eerste reel kost {eerste}. Uw modellen zijn daarin inbegrepen. Elke volgende reel kost {prijs}, met de modellen die we al hebben. Hebt u nieuwe modellen nodig, dan krijgt u daarvoor vooraf een prijs.',
        'Actie: vraagt u uw eerste reel aan tot en met 31 januari 2027, dan kost die {actie} in plaats van {eerste}. Dat geldt één keer per bedrijf.',
        'Elke week een reel kost vanaf {weekprijs} per maand: {weekreels} reels per maand, posten inbegrepen, voor minstens {weekmaanden} maanden. Hiervoor, en voor 3D-werelden en websites, krijgt u vooraf een voorstel met een vaste prijs. Een voorstel blijft 30 dagen geldig. Alle prijzen zijn zonder btw.',
        'We beginnen pas nadat u schriftelijk akkoord gaat. Een mail volstaat. Een datum voor de levering spreken we per opdracht af.',
      ] },
      { kop: 'Wat u krijgt bij een reel', tekst: [
        ['Eén film van {van} tot {tot} seconden, met muziek en geluid, zonder voice-over.', 'Staand beeld (9:16) van {breed} × {hoog} pixels, als mp4-bestand (H.264).', 'Bij uw eerste reel: tot {modellen} modellen van uw producten of mensen. We hergebruiken ze in uw volgende films.', 'Tekst in beeld in één taal.'],
        'Een groter formaat (1080 × 1920), liggend beeld, een langere film of een extra taal kan ook. U krijgt daarvoor vooraf een prijs.',
        'U ontvangt het bestand per mail of via een downloadlink. Bewaar zelf een kopie.',
      ] },
      { kop: 'Wat wij van u nodig hebben', tekst: [
        'Duidelijke foto’s, uw logo en uw idee of wensen. U staat ervoor in dat u die foto’s, logo’s en teksten mag gebruiken. Komt het materiaal later, dan schuift ook de levering op.',
      ] },
      { kop: 'Eerst het idee, dan de film', tekst: [
        'Voor we de film maken, krijgt u het verhaal en een startbeeld te zien. U kunt dan nog alles veranderen. Stopt u op dat moment met een reel, dan betaalt u niets. Na uw akkoord is de film besteld.',
      ] },
      { kop: 'Bijsturen', tekst: [
        ['Een fout van ons, zoals een verkeerd logo, een schrijffout of een product dat duidelijk afwijkt van uw foto’s: herstellen we gratis.', 'Een wens, zoals andere muziek, een andere slotzin of een kortere scène: één ronde is inbegrepen. U verzamelt alles in één bericht.', 'Een nieuw verhaal, een andere plek of andere mensen: dat is een nieuwe reel.'],
        'Laat het ons weten binnen {dagen} dagen na de levering. Horen we niets, dan is de film aanvaard. Een extra ronde kost {rondeprijs}.',
        'Een film met AI is niet tot op de pixel te sturen. Kleine verschillen in kleding, achtergrond of beweging zijn geen fout.',
      ] },
      { kop: 'Gemaakt met AI', tekst: [
        'We maken onze reels met AI, op basis van uw echte foto’s. De Europese regels vragen dat zulke beelden herkenbaar zijn als AI. Post u de film zelf, dan zet u het AI-label van het platform aan en laat u het staan. Posten wij voor u, dan doen wij dat.',
      ] },
      { kop: 'Mensen in beeld', tekst: [
        'Wie herkenbaar in een film komt, moet daar vooraf zelf mee akkoord gaan. Voor minderjarigen is het akkoord van de ouders nodig. U regelt die toestemming en toont ze als wij erom vragen. Trekt iemand de toestemming in, dan laat u ons dat meteen weten.',
        'We maken geen films die misleiden of kwetsen, en geen films met bekende personen, figuren of merken zonder dat de eigenaar akkoord is. Zo’n opdracht mogen we weigeren.',
      ] },
      { kop: 'Wie mag wat gebruiken', tekst: [
        'Na volledige betaling mag u de film wereldwijd en zonder einddatum gebruiken, ook in advertenties. De muziek en het geluid die wij toevoegen, horen bij de film. Voegt u zelf iets toe, dan regelt u daarvoor de rechten.',
        'Uw foto’s en de modellen die we ervan maken, gebruiken we alleen voor u. We tonen uw film alleen als voorbeeld wanneer u dat goedvindt.',
        'Op beelden die met AI gemaakt zijn, rust niet altijd auteursrecht. We kunnen dus niet beloven dat niemand ooit een gelijkaardig beeld maakt.',
      ] },
      { kop: 'Posten in uw naam', tekst: [
        'U geeft ons toegang via de beheerdersrol van het platform. Uw wachtwoord hebben we nooit nodig. Uw kanalen blijven van u. Er gaat niets online voor u het gezien en goedgekeurd hebt.',
        'Reageren op berichten hoort er alleen bij als dat in het voorstel staat. Een vaste afspraak loopt minstens {weekmaanden} maanden. Daarna kunt u ze elke maand stopzetten, met één maand opzeg. Voor storingen of beslissingen van het platform zijn wij niet verantwoordelijk.',
      ] },
      { kop: '3D-werelden en websites', tekst: [
        'In het voorstel staat wat we bouwen, wat het kost, wat er per maand bij hoort en wanneer het klaar is. U stuurt op twee momenten bij: bij het eerste beeld van de ruimte en vlak voor de opening. Latere wijzigingen rekenen we apart, met een prijs vooraf.',
        'Een 3D-wereld werkt in de recente versies van de gangbare browsers. Voor een pand in we-kopen.be gelden de prijzen en afspraken van we-kopen.be.',
      ] },
      { kop: 'Betalen', tekst: [
        'Voor een reel krijgt u de factuur bij de levering. Voor 3D-werelden en websites betaalt u de helft bij de start en de helft bij de oplevering, tenzij het voorstel iets anders zegt. Facturen betaalt u binnen 14 dagen.',
        'Betaalt u te laat, dan gelden de wettelijke intrest en de vaste vergoeding van 40 euro uit de Belgische wet van 2 augustus 2002. Tot de betaling mag u de film niet gebruiken.',
      ] },
      { kop: 'Wat we wel en niet beloven', tekst: [
        'We doen ons werk met zorg, maar beloven geen aantal kijkers, volgers of verkopen. Loopt er iets mis door onze schuld, dan vergoeden we de rechtstreekse schade tot het bedrag dat u voor die opdracht betaalde. Die grens geldt niet bij opzet of een zware fout, of waar de wet ze verbiedt.',
      ] },
      { kop: 'Een klacht of een geschil', tekst: [
        'Mail ons eerst: support@e-woodproducts.com. We zoeken samen een oplossing. Lukt dat niet, dan geldt het Belgische recht en is de ondernemingsrechtbank van Gent bevoegd.',
      ] },
    ],
  },
  fr: {
    kort: [
      'Votre premier reel coûte {eerste}, chaque reel suivant {prijs}, hors TVA : format vertical, {breed} × {hoog} pixels, {van} à {tot} secondes.',
      'Un reel chaque semaine est possible dès {weekprijs} par mois, pour {weekmaanden} mois minimum.',
      'Vous validez d’abord l’idée. Ensuite, nous réalisons le film.',
      'Nous corrigeons nos erreurs gratuitement. Une série de retouches est également incluse, sous {dagen} jours. Une série supplémentaire coûte {rondeprijs}.',
      'Une autre idée est un nouveau reel.',
      'Après paiement, vous utilisez le film partout et aussi longtemps que vous le souhaitez.',
      'Toute personne reconnaissable doit être d’accord. Vous vous en chargez.',
    ],
    artikels: [
      { kop: 'Qui nous sommes et à quoi cela s’applique', tekst: [
        'Ces services sont fournis par E-Products Europe BV, Patijntjestraat 107, 9000 Gand, Belgique, numéro d’entreprise et TVA BE 0500.621.156, RPM Gand, support@e-woodproducts.com. Cela vaut aussi pour les clients aux Pays-Bas, en Allemagne et en France.',
        'Nos services s’adressent aux entreprises, associations et administrations. En acceptant une proposition, vous acceptez aussi ces conditions. Vos propres conditions ne s’appliquent que si nous le confirmons par écrit.',
      ] },
      { kop: 'Prix et commande', tekst: [
        'Votre premier reel coûte {eerste}. Vos modèles sont inclus dans ce prix. Chaque reel suivant coûte {prijs}, avec les modèles déjà créés. S’il vous faut de nouveaux modèles, vous en recevez le prix à l’avance.',
        'Offre : si vous demandez votre premier reel jusqu’au 31 janvier 2027 inclus, il coûte {actie} au lieu de {eerste}. Une fois par entreprise.',
        'Un reel chaque semaine coûte à partir de {weekprijs} par mois : {weekreels} reels par mois, publication incluse, pour {weekmaanden} mois minimum. Pour cette formule, ainsi que pour les mondes 3D et les sites web, vous recevez à l’avance une proposition à prix fixe. Une proposition reste valable 30 jours. Tous les prix s’entendent hors TVA.',
        'Nous ne commençons qu’après votre accord écrit. Un e-mail suffit. La date de livraison est convenue pour chaque commande.',
      ] },
      { kop: 'Ce que vous recevez pour un reel', tekst: [
        ['Un film de {van} à {tot} secondes, avec musique et sons, sans voix off.', 'Format vertical (9:16) de {breed} × {hoog} pixels, en fichier mp4 (H.264).', 'Avec votre premier reel : jusqu’à {modellen} modèles de vos produits ou personnes. Nous les réutilisons dans vos films suivants.', 'Le texte à l’image dans une seule langue.'],
        'Un plus grand format (1080 × 1920), un format horizontal, un film plus long ou une langue supplémentaire sont possibles. Vous en recevez le prix à l’avance.',
        'Vous recevez le fichier par e-mail ou via un lien de téléchargement. Conservez vous-même une copie.',
      ] },
      { kop: 'Ce dont nous avons besoin', tekst: [
        'Des photos nettes, votre logo et votre idée ou vos souhaits. Vous garantissez que vous pouvez utiliser ces photos, logos et textes. Si le matériel arrive plus tard, la livraison est également reportée.',
      ] },
      { kop: 'D’abord l’idée, puis le film', tekst: [
        'Avant de réaliser le film, nous vous montrons l’histoire et une image de départ. À ce stade, vous pouvez encore tout changer. Si vous renoncez alors au reel, vous ne payez rien. Après votre accord, le film est commandé.',
      ] },
      { kop: 'Retouches', tekst: [
        ['Une erreur de notre part, comme un mauvais logo, une faute d’orthographe ou un produit nettement différent de vos photos : nous la corrigeons gratuitement.', 'Un souhait, comme une autre musique, une autre phrase de fin ou une scène plus courte : une série est incluse. Vous rassemblez tout dans un seul message.', 'Une nouvelle histoire, un autre lieu ou d’autres personnes : c’est un nouveau reel.'],
        'Prévenez-nous dans les {dagen} jours après la livraison. Sans nouvelles de votre part, le film est accepté. Une série supplémentaire coûte {rondeprijs}.',
        'Un film réalisé avec l’IA ne se contrôle pas au pixel près. De petites différences de vêtements, de décor ou de mouvement ne sont pas des erreurs.',
      ] },
      { kop: 'Réalisé avec l’IA', tekst: [
        'Nous créons nos reels avec l’IA, à partir de vos vraies photos. Les règles européennes demandent que ces images soient reconnaissables comme issues de l’IA. Si vous publiez le film vous-même, vous activez le label IA de la plateforme et vous le laissez en place. Si nous publions pour vous, nous nous en chargeons.',
      ] },
      { kop: 'Personnes à l’image', tekst: [
        'Toute personne reconnaissable dans un film doit donner son accord à l’avance. Pour les mineurs, l’accord des parents est nécessaire. Vous obtenez ces autorisations et les présentez si nous les demandons. Si quelqu’un retire son accord, vous nous prévenez aussitôt.',
        'Nous ne réalisons pas de films trompeurs ou blessants, ni de films avec des personnalités, des personnages ou des marques sans l’accord du titulaire. Nous pouvons refuser une telle demande.',
      ] },
      { kop: 'Qui peut utiliser quoi', tekst: [
        'Après paiement complet, vous pouvez utiliser le film dans le monde entier et sans limite de temps, y compris en publicité. La musique et les sons que nous ajoutons font partie du film. Si vous ajoutez vous-même quelque chose, vous en réglez les droits.',
        'Nous utilisons vos photos et les modèles qui en sont tirés uniquement pour vous. Nous ne montrons votre film comme exemple qu’avec votre accord.',
        'Les images créées avec l’IA ne sont pas toujours protégées par le droit d’auteur. Nous ne pouvons donc pas promettre que personne ne créera jamais une image semblable.',
      ] },
      { kop: 'Publier en votre nom', tekst: [
        'Vous nous donnez accès via le rôle d’administrateur de la plateforme. Nous n’avons jamais besoin de votre mot de passe. Vos comptes restent les vôtres. Rien n’est publié avant que vous ne l’ayez vu et approuvé.',
        'Répondre aux messages n’est inclus que si la proposition le mentionne. Une formule régulière dure au moins {weekmaanden} mois. Ensuite, vous pouvez l’arrêter chaque mois, avec un mois de préavis. Nous ne sommes pas responsables des pannes ou des décisions de la plateforme.',
      ] },
      { kop: 'Mondes 3D et sites web', tekst: [
        'La proposition indique ce que nous construisons, le prix, les frais mensuels et la date de fin. Vous donnez vos remarques à deux moments : à la première image de l’espace et juste avant l’ouverture. Les changements ultérieurs sont facturés à part, à un prix communiqué à l’avance.',
        'Un monde 3D fonctionne dans les versions récentes des navigateurs courants. Pour un immeuble à we-kopen.be, les prix et conditions de we-kopen.be s’appliquent.',
      ] },
      { kop: 'Paiement', tekst: [
        'Pour un reel, vous recevez la facture à la livraison. Pour les mondes 3D et les sites web, vous payez la moitié au début et la moitié à la livraison, sauf autre accord dans la proposition. Les factures sont payables sous 14 jours.',
        'En cas de retard, l’intérêt légal et l’indemnité fixe de 40 euros de la loi belge du 2 août 2002 s’appliquent. Vous ne pouvez pas utiliser le film avant le paiement.',
      ] },
      { kop: 'Ce que nous promettons, et ce que nous ne promettons pas', tekst: [
        'Nous travaillons avec soin, mais nous ne promettons pas un nombre de vues, d’abonnés ou de ventes. Si un dommage survient par notre faute, nous indemnisons le dommage direct jusqu’au montant payé pour cette commande. Cette limite ne vaut pas en cas d’intention ou de faute lourde, ni lorsque la loi l’interdit.',
      ] },
      { kop: 'Réclamation ou litige', tekst: [
        'Écrivez-nous d’abord : support@e-woodproducts.com. Nous cherchons ensemble une solution. À défaut, le droit belge s’applique et le tribunal de l’entreprise de Gand est compétent.',
      ] },
    ],
  },
  de: {
    kort: [
      'Ihr erstes Reel kostet {eerste}, jedes weitere {prijs}, zzgl. MwSt.: Hochformat, {breed} × {hoog} Pixel, {van} bis {tot} Sekunden.',
      'Jede Woche ein Reel gibt es ab {weekprijs} pro Monat, für mindestens {weekmaanden} Monate.',
      'Sie geben zuerst die Idee frei. Danach machen wir den Film.',
      'Unsere Fehler beheben wir kostenlos. Außerdem ist eine Korrekturrunde inklusive, innerhalb von {dagen} Tagen. Eine weitere Runde kostet {rondeprijs}.',
      'Eine andere Idee ist ein neues Reel.',
      'Nach der Zahlung dürfen Sie den Film überall und so lange Sie möchten verwenden.',
      'Wer erkennbar im Bild ist, muss damit einverstanden sein. Darum kümmern Sie sich.',
    ],
    artikels: [
      { kop: 'Wer wir sind und wofür das gilt', tekst: [
        'Diese Dienste erbringt E-Products Europe BV, Patijntjestraat 107, 9000 Gent, Belgien, Unternehmens- und USt-IdNr. BE 0500.621.156, Register der juristischen Personen Gent, support@e-woodproducts.com. Das gilt auch für Kunden in den Niederlanden, Deutschland und Frankreich.',
        'Unsere Dienste richten sich an Unternehmen, Vereine und öffentliche Einrichtungen. Nehmen Sie ein Angebot an, nehmen Sie auch diese Bedingungen an. Ihre eigenen Bedingungen gelten nur, wenn wir das schriftlich bestätigen.',
      ] },
      { kop: 'Preis und Bestellung', tekst: [
        'Ihr erstes Reel kostet {eerste}. Ihre Modelle sind darin enthalten. Jedes weitere Reel kostet {prijs}, mit den vorhandenen Modellen. Brauchen Sie neue Modelle, erhalten Sie dafür vorab einen Preis.',
        'Aktion: Fragen Sie Ihr erstes Reel bis einschließlich 31. Januar 2027 an, kostet es {actie} statt {eerste}. Das gilt einmal pro Firma.',
        'Jede Woche ein Reel kostet ab {weekprijs} pro Monat: {weekreels} Reels pro Monat, Posten inklusive, für mindestens {weekmaanden} Monate. Dafür sowie für 3D-Welten und Websites erhalten Sie vorab ein Angebot mit festem Preis. Ein Angebot gilt 30 Tage. Alle Preise verstehen sich ohne MwSt.',
        'Wir beginnen erst nach Ihrer schriftlichen Zustimmung. Eine E-Mail genügt. Den Liefertermin vereinbaren wir je Auftrag.',
      ] },
      { kop: 'Was Sie bei einem Reel bekommen', tekst: [
        ['Einen Film von {van} bis {tot} Sekunden, mit Musik und Ton, ohne Voice-over.', 'Hochformat (9:16) mit {breed} × {hoog} Pixeln, als mp4-Datei (H.264).', 'Beim ersten Reel: bis zu {modellen} Modelle Ihrer Produkte oder Personen. Wir verwenden sie in Ihren nächsten Filmen wieder.', 'Text im Bild in einer Sprache.'],
        'Ein größeres Format (1080 × 1920), Querformat, ein längerer Film oder eine weitere Sprache sind ebenfalls möglich. Den Preis dafür erhalten Sie vorab.',
        'Sie bekommen die Datei per E-Mail oder über einen Download-Link. Bewahren Sie selbst eine Kopie auf.',
      ] },
      { kop: 'Was wir von Ihnen brauchen', tekst: [
        'Deutliche Fotos, Ihr Logo und Ihre Idee oder Wünsche. Sie stehen dafür ein, dass Sie diese Fotos, Logos und Texte verwenden dürfen. Kommt das Material später, verschiebt sich auch die Lieferung.',
      ] },
      { kop: 'Erst die Idee, dann der Film', tekst: [
        'Bevor wir den Film machen, zeigen wir Ihnen die Geschichte und ein Startbild. Dann können Sie noch alles ändern. Steigen Sie zu diesem Zeitpunkt aus einem Reel aus, zahlen Sie nichts. Nach Ihrer Freigabe ist der Film bestellt.',
      ] },
      { kop: 'Korrekturen', tekst: [
        ['Ein Fehler von uns, etwa ein falsches Logo, ein Schreibfehler oder ein Produkt, das deutlich von Ihren Fotos abweicht: Das beheben wir kostenlos.', 'Ein Wunsch, etwa andere Musik, ein anderer Schlusssatz oder eine kürzere Szene: Eine Runde ist inklusive. Sie sammeln alles in einer Nachricht.', 'Eine neue Geschichte, ein anderer Ort oder andere Menschen: Das ist ein neues Reel.'],
        'Melden Sie sich innerhalb von {dagen} Tagen nach der Lieferung. Hören wir nichts, gilt der Film als abgenommen. Eine weitere Runde kostet {rondeprijs}.',
        'Ein Film mit KI lässt sich nicht bis aufs Pixel steuern. Kleine Abweichungen bei Kleidung, Hintergrund oder Bewegung sind kein Fehler.',
      ] },
      { kop: 'Mit KI gemacht', tekst: [
        'Wir machen unsere Reels mit KI, auf Basis Ihrer echten Fotos. Die europäischen Regeln verlangen, dass solche Bilder als KI erkennbar sind. Posten Sie den Film selbst, schalten Sie das KI-Label der Plattform ein und lassen es stehen. Posten wir für Sie, übernehmen wir das.',
      ] },
      { kop: 'Menschen im Bild', tekst: [
        'Wer in einem Film erkennbar ist, muss vorher selbst zustimmen. Bei Minderjährigen ist das Einverständnis der Eltern nötig. Sie holen diese Zustimmung ein und legen sie auf Anfrage vor. Zieht jemand die Zustimmung zurück, informieren Sie uns sofort.',
        'Wir machen keine Filme, die täuschen oder verletzen, und keine Filme mit bekannten Personen, Figuren oder Marken ohne Zustimmung des Inhabers. Solche Aufträge dürfen wir ablehnen.',
      ] },
      { kop: 'Wer was verwenden darf', tekst: [
        'Nach vollständiger Zahlung dürfen Sie den Film weltweit und ohne zeitliche Grenze verwenden, auch in Anzeigen. Musik und Ton, die wir hinzufügen, gehören zum Film. Fügen Sie selbst etwas hinzu, klären Sie dafür die Rechte.',
        'Ihre Fotos und die daraus erstellten Modelle verwenden wir nur für Sie. Ihren Film zeigen wir nur als Beispiel, wenn Sie damit einverstanden sind.',
        'Mit KI erstellte Bilder sind nicht immer urheberrechtlich geschützt. Wir können daher nicht versprechen, dass nie jemand ein ähnliches Bild erstellt.',
      ] },
      { kop: 'Posten in Ihrem Namen', tekst: [
        'Sie geben uns Zugang über die Administratorrolle der Plattform. Ihr Passwort brauchen wir nie. Ihre Kanäle bleiben Ihre. Nichts geht online, bevor Sie es gesehen und freigegeben haben.',
        'Das Beantworten von Nachrichten gehört nur dazu, wenn es im Angebot steht. Eine laufende Vereinbarung gilt mindestens {weekmaanden} Monate. Danach können Sie sie monatlich beenden, mit einem Monat Frist. Für Störungen oder Entscheidungen der Plattform sind wir nicht verantwortlich.',
      ] },
      { kop: '3D-Welten und Websites', tekst: [
        'Im Angebot steht, was wir bauen, was es kostet, welche monatlichen Kosten anfallen und wann es fertig ist. Sie geben an zwei Punkten Rückmeldung: beim ersten Bild des Raums und kurz vor der Eröffnung. Spätere Änderungen berechnen wir gesondert, mit Preis vorab.',
        'Eine 3D-Welt funktioniert in den aktuellen Versionen der gängigen Browser. Für ein Haus in we-kopen.be gelten die Preise und Vereinbarungen von we-kopen.be.',
      ] },
      { kop: 'Zahlung', tekst: [
        'Bei einem Reel erhalten Sie die Rechnung mit der Lieferung. Bei 3D-Welten und Websites zahlen Sie die Hälfte zu Beginn und die Hälfte bei der Übergabe, sofern das Angebot nichts anderes sagt. Rechnungen sind innerhalb von 14 Tagen zu zahlen.',
        'Bei verspäteter Zahlung gelten die gesetzlichen Zinsen und die feste Entschädigung von 40 Euro nach dem belgischen Gesetz vom 2. August 2002. Bis zur Zahlung dürfen Sie den Film nicht verwenden.',
      ] },
      { kop: 'Was wir versprechen und was nicht', tekst: [
        'Wir arbeiten sorgfältig, versprechen aber keine Anzahl an Aufrufen, Followern oder Verkäufen. Geht durch unser Verschulden etwas schief, ersetzen wir den unmittelbaren Schaden bis zu dem Betrag, den Sie für diesen Auftrag bezahlt haben. Diese Grenze gilt nicht bei Vorsatz oder grober Fahrlässigkeit oder wo das Gesetz sie verbietet.',
      ] },
      { kop: 'Beschwerden und Streitfälle', tekst: [
        'Schreiben Sie uns zuerst: support@e-woodproducts.com. Wir suchen gemeinsam eine Lösung. Gelingt das nicht, gilt belgisches Recht und zuständig ist das Unternehmensgericht Gent.',
      ] },
    ],
  },
  en: {
    kort: [
      'Your first reel costs {eerste}, every next one {prijs}, excl. VAT: upright, {breed} × {hoog} pixels, {van} to {tot} seconds.',
      'A reel every week is possible from {weekprijs} per month, for at least {weekmaanden} months.',
      'You approve the idea first. Then we make the film.',
      'We fix our own mistakes free of charge. One round of changes is also included, within {dagen} days. An extra round costs {rondeprijs}.',
      'A different idea is a new reel.',
      'Once paid, you can use the film anywhere and for as long as you like.',
      'Anyone recognisable on screen must agree to it. You arrange that.',
    ],
    artikels: [
      { kop: 'Who we are and what this covers', tekst: [
        'These services are provided by E-Products Europe BV, Patijntjestraat 107, 9000 Ghent, Belgium, company and VAT number BE 0500.621.156, register of legal entities Ghent, support@e-woodproducts.com. This also applies to customers in the Netherlands, Germany and France.',
        'Our services are meant for companies, associations and public bodies. By accepting a proposal you also accept these terms. Your own terms only apply if we confirm that in writing.',
      ] },
      { kop: 'Price and ordering', tekst: [
        'Your first reel costs {eerste}. Your models are included in that price. Every next reel costs {prijs}, using the models we already have. If you need new models, you get the price for those up front.',
        'Offer: if you ask for your first reel up to and including 31 January 2027, it costs {actie} instead of {eerste}. This applies once per company.',
        'A reel every week costs from {weekprijs} per month: {weekreels} reels a month, posting included, for at least {weekmaanden} months. For this, and for 3D worlds and websites, you receive a proposal with a fixed price up front. A proposal is valid for 30 days. All prices exclude VAT.',
        'We only start once you have agreed in writing. An email is enough. We agree a delivery date for each order.',
      ] },
      { kop: 'What you get with a reel', tekst: [
        ['One film of {van} to {tot} seconds, with music and sound, no voice-over.', 'Upright (9:16), {breed} × {hoog} pixels, as an mp4 file (H.264).', 'With your first reel: up to {modellen} models of your products or people. We reuse them in your next films.', 'On-screen text in one language.'],
        'A larger format (1080 × 1920), landscape, a longer film or an extra language is possible too. You will get the price up front.',
        'You receive the file by email or through a download link. Please keep a copy yourself.',
      ] },
      { kop: 'What we need from you', tekst: [
        'Clear photos, your logo and your idea or wishes. You confirm that you are allowed to use those photos, logos and texts. If the material arrives later, delivery moves along with it.',
      ] },
      { kop: 'First the idea, then the film', tekst: [
        'Before we make the film, we show you the story and an opening image. You can still change everything at that point. If you decide against the reel then, you pay nothing. Once you agree, the film is ordered.',
      ] },
      { kop: 'Changes', tekst: [
        ['A mistake of ours, such as a wrong logo, a spelling mistake or a product that clearly differs from your photos: we fix it free of charge.', 'A wish, such as different music, another closing line or a shorter scene: one round is included. You put everything in one message.', 'A new story, another place or other people: that is a new reel.'],
        'Let us know within {dagen} days of delivery. If we hear nothing, the film is accepted. An extra round costs {rondeprijs}.',
        'A film made with AI cannot be steered down to the pixel. Small differences in clothing, background or movement are not mistakes.',
      ] },
      { kop: 'Made with AI', tekst: [
        'We make our reels with AI, based on your real photos. European rules require such images to be recognisable as AI. If you post the film yourself, you switch on the platform’s AI label and leave it on. If we post for you, we take care of it.',
      ] },
      { kop: 'People on screen', tekst: [
        'Anyone recognisable in a film must agree beforehand. For minors, the parents’ consent is needed. You arrange that permission and show it if we ask. If someone withdraws their consent, you let us know straight away.',
        'We do not make films that mislead or hurt, nor films with well-known people, characters or brands without the owner’s consent. We may decline such a request.',
      ] },
      { kop: 'Who may use what', tekst: [
        'Once paid in full, you may use the film worldwide and without an end date, ads included. The music and sound we add are part of the film. If you add something yourself, you arrange the rights.',
        'We use your photos and the models made from them only for you. We only show your film as an example if you agree.',
        'Images made with AI are not always protected by copyright. So we cannot promise that nobody will ever create a similar image.',
      ] },
      { kop: 'Posting on your behalf', tekst: [
        'You give us access through the platform’s admin role. We never need your password. Your channels stay yours. Nothing goes live before you have seen and approved it.',
        'Replying to messages is only included if the proposal says so. You can stop a regular arrangement every month, with one month’s notice. We are not responsible for outages or decisions of the platform.',
      ] },
      { kop: '3D worlds and websites', tekst: [
        'The proposal states what we build, what it costs, any monthly costs and when it will be ready. You give feedback at two points: at the first image of the space and just before opening. Later changes are charged separately, with the price up front.',
        'A 3D world works in recent versions of the common browsers. For a building in we-kopen.be, the prices and terms of we-kopen.be apply.',
      ] },
      { kop: 'Payment', tekst: [
        'For a reel, you receive the invoice on delivery. For 3D worlds and websites, you pay half at the start and half on completion, unless the proposal says otherwise. Invoices are due within 14 days.',
        'If you pay late, the statutory interest and the fixed compensation of 40 euros under the Belgian Act of 2 August 2002 apply. You may not use the film until it is paid.',
      ] },
      { kop: 'What we do and do not promise', tekst: [
        'We work with care, but we do not promise a number of views, followers or sales. If something goes wrong through our fault, we compensate the direct damage up to the amount you paid for that order. That limit does not apply to intent or gross negligence, or where the law forbids it.',
      ] },
      { kop: 'Complaints and disputes', tekst: [
        'Email us first: support@e-woodproducts.com. We will look for a solution together. If that fails, Belgian law applies and the Enterprise Court of Ghent has jurisdiction.',
      ] },
    ],
  },
};

export const PRIVACY = {
  nl: { artikels: [
    { kop: 'Wie is verantwoordelijk', tekst: ['E-Products Europe BV, Patijntjestraat 107, 9000 Gent, België, BE 0500.621.156. Vragen over uw gegevens stuurt u naar support@e-woodproducts.com.'] },
    { kop: 'Wat we bewaren', tekst: [
      ['Wat u in een formulier invult: naam, e-mailadres, bedrijf, land en uw vraag. Bij een offerte ook uw btw-nummer en telefoonnummer, als u die geeft.', 'Uw mails en onze antwoorden.', 'De foto’s, logo’s en teksten die u stuurt voor een film of een 3D-wereld, en de modellen die we ervan maken.'],
      'Deze site plaatst geen volgcookies en meet niet wie u bent.',
    ] },
    { kop: 'Waarvoor', tekst: ['Om u te antwoorden, een prijs te maken, uw opdracht uit te voeren en te factureren. Foto’s van herkenbare mensen gebruiken we alleen als die mensen akkoord zijn. Nieuwsbrieven sturen we hierdoor niet.'] },
    { kop: 'Wie het nog ziet', tekst: [
      'We werken met een paar diensten die uw gegevens voor ons verwerken: Cloudflare (bewaart de formulieren), Zendesk (onze klantendienst) en de AI-dienst waarmee we films maken, nu Magnific (alleen de foto’s voor uw film). Onze boekhouder ziet de facturen.',
      'Uw browser haalt de letters van deze site op bij Google en enkele foto’s bij Shopify. Die zien daarbij uw IP-adres. Sommige van deze diensten zijn Amerikaans, waardoor gegevens buiten de Europese Unie verwerkt kunnen worden.',
    ] },
    { kop: 'Hoe lang', tekst: ['Formulieren worden na twee jaar automatisch gewist. Mails bewaren we zolang we ze nodig hebben om u te helpen. Foto’s en modellen wissen we op uw vraag, en uiterlijk twee jaar na uw laatste film. Facturen bewaren we zo lang de wet dat vraagt.'] },
    { kop: 'Wat u kunt vragen', tekst: ['U mag uw gegevens inkijken, laten verbeteren, laten wissen of meenemen, en u mag uw toestemming intrekken. Eén mail naar support@e-woodproducts.com volstaat. Bent u niet tevreden, dan kunt u terecht bij de Gegevensbeschermingsautoriteit in Brussel of bij de toezichthouder in uw land.'] },
  ] },
  fr: { artikels: [
    { kop: 'Qui est responsable', tekst: ['E-Products Europe BV, Patijntjestraat 107, 9000 Gand, Belgique, BE 0500.621.156. Pour toute question sur vos données : support@e-woodproducts.com.'] },
    { kop: 'Ce que nous conservons', tekst: [
      ['Ce que vous indiquez dans un formulaire : nom, adresse e-mail, entreprise, pays et votre question. Pour un devis, aussi votre numéro de TVA et de téléphone si vous les donnez.', 'Vos e-mails et nos réponses.', 'Les photos, logos et textes envoyés pour un film ou un monde 3D, et les modèles que nous en tirons.'],
      'Ce site ne place aucun cookie de suivi et ne mesure pas qui vous êtes.',
    ] },
    { kop: 'Pourquoi', tekst: ['Pour vous répondre, établir un prix, réaliser votre commande et la facturer. Nous n’utilisons des photos de personnes reconnaissables qu’avec leur accord. Nous ne vous enverrons pas de newsletter pour autant.'] },
    { kop: 'Qui d’autre les voit', tekst: [
      'Nous travaillons avec quelques services qui traitent vos données pour nous : Cloudflare (conserve les formulaires), Zendesk (notre service client) et le service d’IA avec lequel nous créons les films, actuellement Magnific (uniquement les photos pour votre film). Notre comptable voit les factures.',
      'Votre navigateur charge les polices de ce site chez Google et quelques photos chez Shopify, qui voient alors votre adresse IP. Certains de ces services sont américains ; des données peuvent donc être traitées hors de l’Union européenne.',
    ] },
    { kop: 'Combien de temps', tekst: ['Les formulaires sont effacés automatiquement après deux ans. Nous gardons les e-mails tant qu’ils sont nécessaires pour vous aider. Nous effaçons les photos et modèles à votre demande, et au plus tard deux ans après votre dernier film. Les factures sont conservées aussi longtemps que la loi l’exige.'] },
    { kop: 'Ce que vous pouvez demander', tekst: ['Vous pouvez consulter, faire corriger, faire effacer ou emporter vos données, et retirer votre accord. Un e-mail à support@e-woodproducts.com suffit. Si vous n’êtes pas satisfait, adressez-vous à l’Autorité de protection des données à Bruxelles ou à l’autorité de votre pays.'] },
  ] },
  de: { artikels: [
    { kop: 'Wer verantwortlich ist', tekst: ['E-Products Europe BV, Patijntjestraat 107, 9000 Gent, Belgien, BE 0500.621.156. Fragen zu Ihren Daten richten Sie an support@e-woodproducts.com.'] },
    { kop: 'Was wir speichern', tekst: [
      ['Was Sie in ein Formular eintragen: Name, E-Mail-Adresse, Firma, Land und Ihre Frage. Bei einem Angebot auch USt-IdNr. und Telefonnummer, wenn Sie diese angeben.', 'Ihre E-Mails und unsere Antworten.', 'Die Fotos, Logos und Texte, die Sie für einen Film oder eine 3D-Welt schicken, und die daraus erstellten Modelle.'],
      'Diese Website setzt keine Tracking-Cookies und misst nicht, wer Sie sind.',
    ] },
    { kop: 'Wofür', tekst: ['Um Ihnen zu antworten, einen Preis zu erstellen, Ihren Auftrag auszuführen und abzurechnen. Fotos erkennbarer Personen verwenden wir nur mit deren Zustimmung. Newsletter schicken wir Ihnen deswegen nicht.'] },
    { kop: 'Wer sie noch sieht', tekst: [
      'Wir arbeiten mit einigen Diensten, die Ihre Daten für uns verarbeiten: Cloudflare (speichert die Formulare), Zendesk (unser Kundendienst) und der KI-Dienst, mit dem wir Filme machen, derzeit Magnific (nur die Fotos für Ihren Film). Unsere Buchhaltung sieht die Rechnungen.',
      'Ihr Browser lädt die Schriften dieser Website bei Google und einige Fotos bei Shopify. Diese sehen dabei Ihre IP-Adresse. Einige dieser Dienste sind amerikanisch, daher können Daten außerhalb der Europäischen Union verarbeitet werden.',
    ] },
    { kop: 'Wie lange', tekst: ['Formulare werden nach zwei Jahren automatisch gelöscht. E-Mails bewahren wir auf, solange wir sie brauchen, um Ihnen zu helfen. Fotos und Modelle löschen wir auf Ihren Wunsch und spätestens zwei Jahre nach Ihrem letzten Film. Rechnungen bewahren wir so lange auf, wie das Gesetz es verlangt.'] },
    { kop: 'Was Sie verlangen können', tekst: ['Sie können Ihre Daten einsehen, berichtigen, löschen oder mitnehmen und Ihre Zustimmung zurückziehen. Eine E-Mail an support@e-woodproducts.com genügt. Sind Sie nicht zufrieden, wenden Sie sich an die belgische Datenschutzbehörde in Brüssel oder an die Aufsichtsbehörde Ihres Landes.'] },
  ] },
  en: { artikels: [
    { kop: 'Who is responsible', tekst: ['E-Products Europe BV, Patijntjestraat 107, 9000 Ghent, Belgium, BE 0500.621.156. Send questions about your data to support@e-woodproducts.com.'] },
    { kop: 'What we keep', tekst: [
      ['What you enter in a form: name, email address, company, country and your question. For a quote also your VAT and phone number, if you give them.', 'Your emails and our replies.', 'The photos, logos and texts you send for a film or a 3D world, and the models we make from them.'],
      'This site places no tracking cookies and does not measure who you are.',
    ] },
    { kop: 'What for', tekst: ['To answer you, prepare a price, carry out your order and invoice it. We only use photos of recognisable people if they agree. We will not send you newsletters because of this.'] },
    { kop: 'Who else sees it', tekst: [
      'We work with a few services that process your data for us: Cloudflare (stores the forms), Zendesk (our customer service) and the AI service we make films with, currently Magnific (only the photos for your film). Our accountant sees the invoices.',
      'Your browser loads this site’s fonts from Google and some photos from Shopify. They see your IP address when it does. Some of these services are American, so data may be processed outside the European Union.',
    ] },
    { kop: 'For how long', tekst: ['Forms are deleted automatically after two years. We keep emails for as long as we need them to help you. We delete photos and models when you ask, and at the latest two years after your last film. We keep invoices for as long as the law requires.'] },
    { kop: 'What you can ask', tekst: ['You can view, correct, delete or take your data with you, and withdraw your consent. One email to support@e-woodproducts.com is enough. If you are not satisfied, you can turn to the Belgian Data Protection Authority in Brussels or the authority in your own country.'] },
  ] },
};
