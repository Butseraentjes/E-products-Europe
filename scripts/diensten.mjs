// De pagina's van het servicecenter: start, reels, 3D-werelden, contact, voorwaarden, privacy.
// bouw.mjs geeft zijn gereedschap door (h), zodat alles dezelfde kop, voet en stijl houdt.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { VOORWAARDEN, PRIVACY, VERSIE } from '../src/voorwaarden.mjs';

export function maakDiensten(h) {
  const { WORTEL, SITE, API_BASIS, lees, groep, WINKELS, N, F, t, land, esc, url, pagina, img, ICOON, balk, schot, MATEN, beeld, beeldAlt, winkel, firma, getal, datum, organisatieLd, zakband } = h;
  const D = lees('data/diensten.json');
  const R = lees('data/reels.json');
  const MARKT = lees('data/marktprijzen.json');
  const MAIL = groep.koepel.contact;
  const UUR = F.antwoord_uren;

  // Een film die op toestemming wacht, komt er niet in. Lokaal toch bekijken:
  // EPEUROPE_MET_WACHT=1 node scripts/bouw.mjs
  const MET_WACHT = process.env.EPEUROPE_MET_WACHT === '1';
  const bronmap = (r) => join(WORTEL, r.wacht ? 'src/reels-wacht' : 'src/reels');
  const WACHT = MET_WACHT && existsSync(join(WORTEL, 'src/reels-wacht/reels.json')) ? lees('src/reels-wacht/reels.json').reels : [];
  // Klantfilms staan gewoon tussen de onze; `plek` zegt waar (0 = vooraan).
  const REELS = [...R.reels];
  for (const r of WACHT) REELS.splice(r.plek ?? REELS.length, 0, r);
  const reel = (id) => REELS.find((r) => r.id === id);
  const EIGEN = REELS.filter((r) => !r.klant);
  const FILMDELEN = ['.mp4', '-kort.mp4', '-smal.mp4', '.webp'];
  for (const r of REELS) for (const s of FILMDELEN)
    if (!existsSync(join(bronmap(r), r.id + s))) throw new Error(`Filmbestand ontbreekt: ${r.id}${s}`);

  // 2500 → 2.500, 87.5 → 87,50, telkens zoals de taal het schrijft
  const cijfer = (n, taal) => {
    const [heel, cent] = (Number.isInteger(n) ? String(n) : n.toFixed(2)).split('.');
    return heel.replace(/\B(?=(\d{3})+$)/g, { nl: '.', de: '.', en: ',', fr: '\u202f' }[taal]) + (cent ? (taal === 'en' ? '.' : ',') + cent : '');
  };
  const teken = (s, taal) => (taal === 'nl' ? `€ ${s}` : taal === 'en' ? `€${s}` : `${s} €`);
  const prijs = (n, taal) => teken(cijfer(n, taal), taal);
  const VARS = { ...D.reel, ...D.week, jaar: F.actief_sinds, n: N, uur: UUR };
  const A = D.actie;
  if (A.prijs * 2 !== D.reel.eerste) throw new Error('actie: "halve prijs" klopt niet met reel.eerste');
  const ERNA = new Date(Date.parse(`${A.tot}T12:00:00Z`) + 864e5).toISOString().slice(0, 10);
  const actieVars = (taal) => ({ actie: cijfer(A.prijs, taal), totdag: datum(A.tot, taal), erna: datum(ERNA, taal) });
  // Twee versies naast elkaar; een klasse op <html> beslist welke u ziet (zie ACTIE_EINDE in bouw.mjs).
  const wissel = (actie, gewoon, tag = 'span') => `<${tag} class="alleen-actie">${actie}</${tag}><${tag} class="alleen-gewoon">${gewoon}</${tag}>`;
  // een bedrag breekt nooit af voor het euroteken, en Frans nooit voor ? ! : ; of »
  const vast = (s) => s.replace(/€ (?=\d)/g, '€&nbsp;').replace(/(\d) €/g, '$1&nbsp;€').replace(/ (?=[?!:;»])/g, '&nbsp;').replace(/« /g, '«&nbsp;');
  const tt = (k, taal, extra) => vast(esc(t(k, taal, { ...VARS, ...actieVars(taal), ...extra })));
  const naarVraag = (taal, dienst) => `${url(taal, 'contact')}${dienst ? `?dienst=${dienst}` : ''}`;
  const pijlknop = (href, tekst, soort = 'inkt', extern = false) =>
    `<a class="knop knop--${soort}" href="${href}"${extern ? ' rel="noopener"' : ''}>${esc(tekst)} ${ICOON.pijl}</a>`;

  // ── films ───────────────────────────────────────────────────────────────
  const speel = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>';

  const gsm = (r, taal, { klasse = '', meteen = false } = {}) => `<div class="gsm${klasse ? ` ${klasse}` : ''}">
            <img src="/reels/${r.id}.webp" width="720" height="1280" alt="${esc(`${r.titel[taal]}: ${r.wat[taal]}`)}" decoding="async"${meteen ? ' fetchpriority="high"' : ' loading="lazy"'}>
            <video muted loop playsinline preload="none" data-loop="/reels/${r.id}-kort.mp4" data-loop-smal="/reels/${r.id}-smal.mp4" aria-hidden="true" tabindex="-1"></video>
          </div>`;

  const filmkaart = (r, taal) => `<li class="filmkaart">
          <a class="filmkaart__knop" href="/reels/${r.id}.mp4" data-film="/reels/${r.id}.mp4" data-beeld="/reels/${r.id}.webp" data-titel="${esc(r.titel[taal])}" data-wat="${esc(r.wat[taal])}" aria-label="${tt('reel.speel', taal, { titel: r.titel[taal] })}">
            <img src="/reels/${r.id}.webp" width="720" height="1280" alt="" loading="lazy" decoding="async">
            <video muted loop playsinline preload="none" data-loop="/reels/${r.id}-kort.mp4" data-loop-smal="/reels/${r.id}-smal.mp4" aria-hidden="true" tabindex="-1"></video>
            <span class="filmkaart__speel">${speel}<span>0:${String(r.sec).padStart(2, '0')}</span></span>
          </a>
          <p class="filmkaart__titel">${esc(r.titel[taal])}</p>
          <p class="filmkaart__wat">${r.klant ? `<strong>${esc(r.klant)}.</strong> ` : ''}${esc(r.wat[taal])}</p>
        </li>`;

  const filmvenster = (taal) => `  <dialog class="filmvenster" id="filmvenster" aria-labelledby="filmtitel">
    <div class="filmvenster__in">
      <video controls playsinline></video>
      <div class="filmvenster__tekst">
        <h2 class="kop-m" id="filmtitel"></h2>
        <p id="filmwat"></p>
        <a class="knop knop--amber" href="${naarVraag(taal, 'reel')}">${tt('reel.zoietsook', taal)} ${ICOON.pijl}</a>
        <button class="knop knop--glas" type="button" data-sluit>${tt('reel.sluit', taal)}</button>
      </div>
    </div>
  </dialog>
`;
  const script = (taal, metFilm) => `${metFilm ? filmvenster(taal) : ''}  <script src="/diensten.js?v=${h.stempel('src/diensten.js')}" defer></script>
`;

  const wereldbeeld = (naam, alt, w = 1600, hh = 1000) => `<img src="/wereld/${naam}.webp" width="${w}" height="${hh}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  const wereldfilm = (naam, taal, alt, { smal = false, meteen = false } = {}) =>
    `<img src="/wereld/${naam}.webp" width="1600" height="900" alt="${esc(alt)}" decoding="async"${meteen ? ' fetchpriority="high"' : ' loading="lazy"'}>
      <video muted loop playsinline preload="none" data-loop="/wereld/${naam}.mp4"${smal ? ` data-loop-smal="/wereld/${naam}-gsm.mp4"` : ''} aria-hidden="true" tabindex="-1"></video>`;

  // ── het korte formulier ─────────────────────────────────────────────────
  const DIENSTEN = [...D.volgorde, 'meubel', 'anders'];

  function vraagBlok(taal, { dienst = '', titel = 'vraag.kop', vb = 'vraag.bericht.vb', niveau = 'h2', rechts = '' } = {}) {
    const chips = DIENSTEN.map(
      (d) => `<label class="vinkje"><input type="checkbox" name="dienst" value="${d}"${d === dienst ? ' checked' : ''}><span>${tt(`dienst.${d}`, taal)}</span></label>`
    ).join('\n            ');
    const landen = ['BE', 'NL', 'DE', 'FR', 'LU'].map((c) => `<option value="${c}">${esc(land(c, taal))}</option>`).join('');
    const leeg = `<span class="magleeg">${tt('vraag.magleeg', taal)}</span>`;
    const tekst = {
      api: `${API_BASIS}/api/aanvraag`, taal, mail: MAIL,
      leeg: t('vraag.fout.leeg', taal), bezig: t('form.bezig', taal), verstuur: t('vraag.verstuur', taal),
      gelukt: t('vraag.gelukt.tekst', taal, { uur: UUR }), mislukt: t('form.mislukt', taal),
      velden: { bericht: t('vraag.bericht', taal), naam: t('vraag.naam', taal), email: t('vraag.email', taal) },
      // Het ticket leest onze support: daarom altijd in het Nederlands.
      diensten: Object.fromEntries(DIENSTEN.map((d) => [d, t(`dienst.${d}`, 'nl')])),
    };
    return `  <section class="vraagband" id="vraag">
    <div class="vraagband__in">
      <div class="vraagband__links">
        <${niveau} class="${niveau === 'h1' ? 'kop-xl' : 'kop-l'}">${tt(titel, taal)}</${niveau}>
        <p class="lood">${tt('vraag.lood', taal)}</p>
        ${rechts}
      </div>
      <div class="aanvraag">
        <form id="vraagFormulier" novalidate>
          <fieldset>
            <legend>${tt('vraag.waarover', taal)}</legend>
            <div class="vinkjes">
            ${chips}
            </div>
            <p class="meubelhint" id="meubelHint" hidden>${tt('vraag.meubelhint', taal)} <a href="${url(taal, 'zakelijk')}#aanvraag">${tt('vraag.meubelhint.link', taal)}</a>.</p>
          </fieldset>
          <div class="veld"><label for="v-bericht">${tt('vraag.bericht', taal)}</label><textarea id="v-bericht" name="bericht" required maxlength="2000" placeholder="${tt(vb, taal)}"></textarea></div>
          <div class="velden">
            <div class="veld"><label for="v-naam">${tt('vraag.naam', taal)}</label><input id="v-naam" name="naam" required maxlength="120" autocomplete="name"></div>
            <div class="veld"><label for="v-email">${tt('vraag.email', taal)}</label><input id="v-email" name="email" type="email" required maxlength="160" autocomplete="email"></div>
            <div class="veld"><label for="v-bedrijf">${tt('vraag.bedrijf', taal)} ${leeg}</label><input id="v-bedrijf" name="bedrijf" maxlength="120" autocomplete="organization"></div>
            <div class="veld"><label for="v-land">${tt('vraag.land', taal)} ${leeg}</label><select id="v-land" name="land"><option value="">${tt('vraag.land.kies', taal)}</option>${landen}<option value="XX">${tt('vraag.land.ander', taal)}</option></select></div>
          </div>
          <div class="melding--fout" id="vraagFout" role="alert" hidden></div>
          <button class="knop knop--groen knop--breed" type="submit" id="vraagKnop">${tt('vraag.verstuur', taal)}</button>
          <p class="aanvraag__onder">${tt('vraag.privacy', taal)} <a href="${url(taal, 'privacy')}">${tt('nav.privacy', taal)}</a></p>
        </form>
        <div class="gelukt" id="vraagGelukt" hidden tabindex="-1">
          <h3>${tt('vraag.gelukt.kop', taal)}</h3>
          <p id="vraagGeluktTekst"></p>
        </div>
        <script type="application/json" id="vraagTekst">${JSON.stringify(tekst).replace(/</g, '\\u003c')}</script>
      </div>
    </div>
  </section>
`;
  }
  const mailregel = (taal) => `<p class="mailregel">${tt('vraag.onder', taal)} <a href="mailto:${MAIL}">${esc(MAIL)}</a></p>`;

  // ── werkwijze: van foto naar film ───────────────────────────────────────
  const werkBlok = (taal) => `  <section class="werk">
    <div class="werk__beeld op">
      <figure class="werk__foto"><img src="${beeld('hero', 800)}" width="2048" height="2048" alt="${esc(beeldAlt('hero', taal))}" loading="lazy" decoding="async"><figcaption>${tt('werk.foto', taal)}</figcaption></figure>
      <svg class="werk__pijl" viewBox="0 0 120 80" aria-hidden="true" focusable="false"><path d="M6 14c34-14 76 2 92 44M98 58l-22-8M98 58l8-23" fill="none" stroke="#F0A43A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <figure class="werk__film">${gsm(reel('seizoenen'), taal)}<figcaption>${tt('werk.film', taal)}</figcaption></figure>
      <p class="werk__bij">${tt('werk.bijschrift', taal)}</p>
    </div>
    <div>
      <h2 class="kop-l">${tt('werk.kop', taal)}</h2>
      <ol class="werkstappen">
        ${[1, 2, 3, 4].map((n) => `<li class="op"><h3>${tt(`werk.${n}.kop`, taal)}</h3><p>${tt(`werk.${n}.tekst`, taal)}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </section>
`;

  // centen klein naast het grote bedrag, zoals op een prijskaartje
  const kaartje = (n, taal) => { const [heel, cent] = cijfer(n, taal).split(/[.,](?=\d\d$)/); return cent ? `<span class="vh">${vast(prijs(n, taal))}</span><span aria-hidden="true">${vast(teken(`${heel}<sup>${cent}</sup>`, taal).replace(/<\/sup> €/, '</sup>&nbsp;€'))}</span>` : vast(prijs(n, taal)); };
  const prijsgroot = (taal) => `<p class="prijsgroot alleen-actie"><span class="prijsgroot__getal">${kaartje(A.prijs, taal)}</span><span class="prijsgroot__bij">${tt('actie.eerste', taal)}<br><strong>${tt('actie.tot', taal)}</strong><br><small>${tt('actie.erna', taal)}</small></span></p>
      <p class="prijsgroot alleen-gewoon"><span class="prijsgroot__getal">${kaartje(D.reel.eerste, taal)}</span><span class="prijsgroot__bij">${tt('prijs.eerste', taal)}<br><strong>${tt('prijs.daarna', taal)}</strong><br><small>${tt('prijs.excl', taal)}</small></span></p>`;

  // ── startpagina ─────────────────────────────────────────────────────────
  function startPagina(taal) {
    const PRIJS = { reel: wissel(vast(prijs(A.prijs, taal)), vast(prijs(D.reel.eerste, taal))), week: esc(`${t('prijs.vanaf', taal)} ${prijs(D.week.weekprijs, taal)}`), wereld: tt('prijs.maat', taal), web: tt('prijs.maat', taal) };
    const BIJ = { reel: t('prijs.daarna', taal, VARS), week: t('prijs.permaand', taal) };
    const MEER = { reel: url(taal, 'reels'), week: `${url(taal, 'reels')}#aanbod`, wereld: url(taal, 'wereld'), web: url(taal, 'winkels') };
    const keuzes = D.volgorde.map(
      (d, i) => `<li class="keuze">
          <button type="button" class="keuze__knop" data-keuze="${d}" aria-expanded="${i === 0}" aria-controls="podium-${d}">
            <span class="keuze__naam">${tt(`dienst.${d}`, taal)}</span>
            <span class="keuze__prijs${BIJ[d] ? ' keuze__prijs--vast' : ''}">${PRIJS[d]}</span>
            <span class="keuze__kort${BIJ[d] ? ' keuze__kort--half' : ''}">${tt(`dienst.${d}.kort`, taal)}</span>${BIJ[d] ? `
            <span class="keuze__bij">${esc(BIJ[d])}</span>` : ''}
          </button>
          <p class="keuze__acties"><a class="knop knop--groen knop--klein" href="${naarVraag(taal, d)}">${tt('home.vraagaan', taal)}</a> <a class="keuze__meer" href="${MEER[d]}">${tt('home.meer', taal)}</a></p>
        </li>`
    ).join('\n        ');

    const weken = ['schat', 'klus', 'vroeger-nu', 'goochelaar'].map(
      (id, i) => `<li><span class="week__kop">${tt('podium.weekn', taal, { n: i + 1 })}</span>${gsm(reel(id), taal)}<span class="week__gepost">${ICOON.vink('#F0A43A')}${tt('podium.gepost', taal)}</span></li>`
    ).join('\n            ');

    const kolommen = [[], [], []];
    WINKELS.forEach((w, i) => kolommen[i % 3].push(w));
    const muur = kolommen
      .map((kol) => `<div class="muur__kol"><div class="muur__band">${kol.concat(kol).map((w) => `<div class="tegel">${balk(w)}${img(schot(w, 'muur'), MATEN.muur, '', ' loading="lazy"')}</div>`).join('')}</div></div>`)
      .join('\n            ');

    const com = winkel('e-woodproducts.com');
    const landtegels = [['BE', com], ['NL', com], ['DE', winkel('picknickbaenke.de')], ['FR', winkel('tablesdepiquenique.fr')]]
      .map(([c, w]) => `<a class="landregel" href="${w.url}" rel="noopener"><span class="landregel__code">${c}</span><span class="landregel__naam">${esc(land(c, taal))}</span><span class="landregel__winkel">${esc(w.naam)}</span></a>`)
      .join('\n          ');

    const inhoud = `  <section class="balie">
    <div class="balie__kop">
      <h1>${tt('home.kop1', taal)} <span class="markeer">${tt('home.kop2', taal)}</span></h1>
      <p class="lood">${tt('home.lood', taal)}</p>
    </div>
    <div class="podium" aria-live="off">
      <div class="podium__vlak podium__vlak--reel" id="podium-reel" data-podium="reel">
        ${h.ringen}
        ${gsm(reel('bende'), taal, { klasse: 'gsm--links', meteen: true })}
        ${gsm(reel('schat'), taal, { klasse: 'gsm--rechts', meteen: true })}
        ${gsm(reel('klus'), taal, { klasse: 'gsm--midden', meteen: true })}
        <p class="podium__label">${tt('podium.reel', taal)}</p>
      </div>
      <div class="podium__vlak podium__vlak--week" id="podium-week" data-podium="week" hidden>
        <ol class="weken">
            ${weken}
        </ol>
        <p class="podium__label">${tt('podium.week', taal)}</p>
      </div>
      <div class="podium__vlak podium__vlak--wereld" id="podium-wereld" data-podium="wereld" hidden>
        ${wereldfilm('stad', taal, t('wereld.alt.stad', taal), { smal: true })}
        <p class="podium__label">${tt('podium.wereld', taal)}</p>
      </div>
      <div class="podium__vlak podium__vlak--web" id="podium-web" data-podium="web" hidden>
        <div class="muur__rek" aria-hidden="true">
            ${muur}
        </div>
        <p class="podium__label">${tt('podium.web', taal)}</p>
      </div>
    </div>
    <div class="balie__keuze">
      <h2>${tt('home.kies', taal)}</h2>
      <ul class="keuzes">
        ${keuzes}
      </ul>
    </div>
  </section>

  <section class="filmband">
    <div class="filmband__kop">
      <div>
        <h2 class="kop-l">${tt('home.reels.kop', taal)}</h2>
        <p class="lood">${tt('home.reels.tekst', taal)}</p>
      </div>
      ${prijsgroot(taal)}
    </div>
    <ul class="filmrij" id="filmrij" tabindex="0" aria-label="${tt('nav.reels', taal)}">
        ${EIGEN.map((r) => filmkaart(r, taal)).join('\n        ')}
    </ul>
    <div class="filmband__voet">
      <div class="pijltjes">
        <button type="button" data-schuif="-1" aria-controls="filmrij" aria-label="${tt('reel.vorige', taal)}"><span class="draai">${ICOON.pijl}</span></button>
        <button type="button" data-schuif="1" aria-controls="filmrij" aria-label="${tt('reel.volgende', taal)}">${ICOON.pijl}</button>
      </div>
      <p>${tt('reels.linde', taal)}</p>
      ${pijlknop(url(taal, 'reels'), t('home.reels.knop', taal), 'amber')}
    </div>
  </section>

${werkBlok(taal)}
  <section class="wereldband">
    <div class="wereldband__film op">
      ${wereldbeeld('showroom', t('wereld.alt.showroom', taal))}
    </div>
    <div class="wereldband__tekst op">
      <h2 class="kop-l">${tt('home.wereld.kop', taal)}</h2>
      <p class="lood">${tt('home.wereld.tekst', taal)}</p>
      <div class="knoppen">
        ${pijlknop(url(taal, 'wereld'), t('nav.wereld', taal))}
        <a class="knop knop--rand" href="${D.wereld.winkel_url}" rel="noopener">${tt('wereld.probeer', taal)}</a>
      </div>
    </div>
  </section>

  <section class="zelf">
    <div class="zelf__in">
      <div>
        <h2 class="kop-l">${tt('home.zelf.kop', taal)}</h2>
        <p class="lood">${tt('home.zelf.tekst', taal)}</p>
      </div>
      <dl class="cijfers">
        <div><dt>${N}</dt><dd>${esc(t('cijfer.winkels', taal))}</dd></div>
        <div><dt>${F.actief_sinds}</dt><dd>${esc(t('cijfer.sinds', taal))}</dd></div>
        <div><dt>${getal(F.bestellingen_sinds_2011, taal)}+</dt><dd>${esc(t('cijfer.bestellingen', taal))}</dd></div>
        <div><dt>${getal(F.magazijn_m2, taal)}&nbsp;m²</dt><dd>${esc(t('cijfer.magazijn', taal))}</dd></div>
      </dl>
    </div>
    <div class="landregels">
      <p>${tt('home.zelf.land', taal)}</p>
      <div>
          ${landtegels}
          <a class="landregel landregel--alle" href="${url(taal, 'winkels')}"><span class="landregel__naam">${tt('home.zelf.alle', taal)}</span>${ICOON.pijl}</a>
      </div>
    </div>
  </section>

${zakband(taal)}

${vraagBlok(taal, { rechts: mailregel(taal) })}${script(taal, true)}`;
    return pagina({
      taal, paginaId: 'start', titel: t('home.titel', taal), meta: t('home.meta', taal, VARS), inhoud,
      extraHoofd: organisatieLd(taal), ogBeeld: '/reels/deelbeeld.jpg',
    });
  }

  // ── reels ───────────────────────────────────────────────────────────────
  const lijst = (sleutels, taal, kleur) => sleutels.map((k) => `<li>${ICOON.vink(kleur)}<span>${tt(k, taal)}</span></li>`).join('\n            ');
  const faq = (taal) => [6, 1, 2, 3, 4, 5, 0].map((n) => `<details class="faq__vraag"><summary>${tt(`faq.${n}.v`, taal)}</summary><p>${tt(`faq.${n}.a`, taal)}</p></details>`).join('\n      ');

  function reelsPagina(taal) {
    const inhoud = `  <section class="dienstkop">
    <div>
      <h1 class="kop-xl">${tt('reels.kop1', taal)}</h1>
      ${prijsgroot(taal)}
      <p class="lood">${tt('reels.lood', taal)}</p>
      <div class="knoppen">
        ${pijlknop('#vraag', t('reels.knop', taal))}
        <a class="knop knop--rand" href="#voorbeelden">${tt('reels.knop2', taal)}</a>
      </div>
    </div>
    <div class="podium"><div class="podium__vlak podium__vlak--reel">
        ${h.ringen}
        ${gsm(reel('seizoenen'), taal, { klasse: 'gsm--links', meteen: true })}
        ${gsm(reel('vroeger-nu'), taal, { klasse: 'gsm--rechts', meteen: true })}
        ${gsm(reel('goochelaar'), taal, { klasse: 'gsm--midden', meteen: true })}
        <p class="podium__label">${tt('podium.reel', taal)}</p>
    </div></div>
  </section>

  <section class="filmband" id="voorbeelden">
    <div class="filmband__kop"><div>
      <h2 class="kop-l">${tt('reels.wall.kop', taal)}</h2>
      <p class="lood">${tt('reels.wall.tekst', taal)}</p>
    </div></div>
    <ul class="filmraster${REELS.length % 5 === 0 ? ' filmraster--vijf' : ''}">
        ${REELS.map((r) => filmkaart(r, taal)).join('\n        ')}
    </ul>
    ${REELS.some((r) => r.klant) ? '' : `<p class="filmband__klant">${tt('reels.linde', taal)}</p>`}
  </section>

${werkBlok(taal)}
  <section class="aanbod" id="aanbod">
    <h2 class="kop-l">${tt('aanbod.kop', taal)}</h2>
    <article class="aanbodkaart aanbodkaart--een op">
      <div>
        <h3>${tt('dienst.reel', taal)}</h3>
        ${prijsgroot(taal)}
        <p>${tt('aanbod.reel.tekst', taal)}</p>
        ${pijlknop('#vraag', t('reels.knop', taal), 'groen')}
      </div>
      <ul class="vinklijst">
            ${lijst([3, 1, 2, 6, 4, 5].map((n) => `aanbod.reel.${n}`), taal, '#2E6B3E')}
      </ul>
    </article>
    <div class="weekstrook">
      <p><strong>${tt('aanbod.week.vraag', taal)}</strong> ${tt('aanbod.week.zin', taal)}</p>
      <a class="knop knop--rand" href="${naarVraag(taal, 'week')}">${tt('aanbod.week.knop', taal)}</a>
    </div>
    <p class="aanbod__meer"><a href="${url(taal, 'prijzen')}">${tt('aanbod.alles', taal)}</a></p>
  </section>

  <section class="bijsturen">
    <h2 class="kop-l">${tt('bij.kop', taal)}</h2>
    <p class="lood">${tt('bij.lood', taal)}</p>
    <dl class="bijsturen__lijst">
      ${[1, 2, 3].map((n) => `<div class="op"><dt>${tt(`bij.${n}.kop`, taal)}</dt><dd>${tt(`bij.${n}.tekst`, taal)}</dd><dd class="bijsturen__wat">${tt(`bij.${n}.wat`, taal)}</dd></div>`).join('\n      ')}
    </dl>
    <p class="bijsturen__voet">${tt('bij.voet', taal)} <a href="${url(taal, 'voorwaarden')}">${tt('nav.voorwaarden', taal).toLowerCase()}</a>.</p>
  </section>

  <section class="faq">
    <h2 class="kop-l">${tt('faq.kop', taal)}</h2>
    <div>
      ${faq(taal)}
    </div>
  </section>

${vraagBlok(taal, { dienst: 'reel', titel: 'vraag.kop.reel', rechts: mailregel(taal) })}${script(taal, true)}`;
    const ld = [
      dienstLd(taal, 'reels', t('dienst.reel', taal), t('reels.meta', taal, VARS), [[t('prijs.eerste', taal), D.reel.eerste], [t('dienst.reel', taal), D.reel.prijs]]),
      ...REELS.map((r) => ({
        '@context': 'https://schema.org', '@type': 'VideoObject', name: r.titel[taal], description: r.wat[taal],
        thumbnailUrl: `${SITE}/reels/${r.id}.webp`, contentUrl: `${SITE}/reels/${r.id}.mp4`, uploadDate: R.online, duration: `PT${r.sec}S`,
      })),
    ];
    return pagina({
      taal, paginaId: 'reels', titel: t('reels.titel', taal, VARS), meta: t('reels.meta', taal, VARS), inhoud,
      extraHoofd: ldBlok(ld), ogBeeld: '/reels/deelbeeld.jpg',
    });
  }

  // Wat anderen vragen: elke balk een bedrijf, zonder namen. De onze staan er op hun plaats tussen.
  function marktBlok(taal) {
    const anderen = [...MARKT.los].sort((a, b) => a - b), top = anderen.at(-1), mid = (anderen.length - 1) / 2, midden = anderen[mid];
    if (!Number.isInteger(mid) || anderen.filter((p) => p >= midden).length * 2 <= anderen.length) throw new Error('marktprijzen: oneven aantal nodig voor "meer dan de helft"');
    const balken = (eerste, klasse) => `<ol class="markt__balken ${klasse}">
        ${[
          ...anderen.map((p, i) => ({ p, wie: 'markt.bedrijf', soort: i === mid ? 'midden' : p === top ? 'top' : '' })),
          { p: D.reel.prijs, wie: 'markt.wij.volgende', soort: 'wij' }, { p: eerste, wie: 'markt.wij.eerste', soort: 'wij' },
        ].sort((a, b) => a.p - b.p).map((b, i, alle) => {
          const plek = b.soort !== 'wij' ? '' : alle.findIndex((x) => x.soort === 'wij') === i ? ' markt__balk--eerst' : ' markt__balk--dan';
          return `<li class="markt__balk${b.soort ? ` markt__balk--${b.soort}` : ''}${plek}" style="--h:${(b.p / top * 100).toFixed(1)}%"><span class="vh">${tt(b.wie, taal)}: </span><span class="markt__bedrag">${b.soort === 'midden' ? `<small>${tt('markt.midden', taal)}</small> ` : ''}${vast(prijs(b.p, taal))}</span></li>`;
        }).join('\n        ')}
      </ol>`;
    const extra = { aantal: anderen.length, midden: cijfer(midden, taal), datum: datum(MARKT.nagekeken, taal) };
    return `  <section class="markt" id="vergelijken">
    <h2 class="kop-l">${tt('markt.kop', taal)}</h2>
    <p class="lood">${tt('markt.lood', taal, extra)} ${wissel(tt('markt.bij.actie', taal), tt('markt.bij', taal))}</p>
    <figure class="markt__beeld op">
      <p class="markt__sleutel"><span class="markt__wij">${tt('markt.wij', taal)}</span><span>${tt('markt.anderen', taal)}</span></p>
      ${balken(A.prijs, 'alleen-actie')}
      ${balken(D.reel.eerste, 'alleen-gewoon')}
      <figcaption>${tt('markt.voet', taal, extra)}</figcaption>
    </figure>
  </section>

`;
  }

  // ── prijzen: de eerste reel als kassabon, daaronder al de rest ──────────
  function prijzenPagina(taal) {
    const p = (n) => vast(prijs(n, taal));
    const regel = (naam, bedrag, klasse = '') => `<li${klasse ? ` class="${klasse}"` : ''}><span>${naam}</span><span>${bedrag}</span></li>`;
    const bon = `<div class="bon">
          <p class="bon__kop">E-Products Europe</p>
          <p class="bon__sub">${tt('bon.kop', taal)}</p>
          <ul class="bon__regels">
            ${regel(tt('bon.idee', taal), p(0))}
            ${regel(tt('bon.startbeeld', taal), p(0))}
            ${regel(tt('bon.modellen', taal), p(0))}
            ${regel(tt('bon.film', taal), p(D.reel.eerste))}
            ${regel(tt('bon.ronde', taal), p(0))}
            ${regel(tt('bon.actie', taal), `−&nbsp;${p(D.reel.eerste - A.prijs)}`, 'bon__actie alleen-actie')}
          </ul>
          <p class="bon__totaal"><span>${tt('bon.totaal', taal)}</span><span class="alleen-actie">${p(A.prijs)}</span><span class="alleen-gewoon">${p(D.reel.eerste)}</span></p>
          <p class="bon__voet">${tt('bon.voet', taal)}</p>
        </div>`;
    const rij = (kop, tekst, bedrag, bij = '') => `<div><dt>${kop}</dt><dd>${tekst}</dd><dd class="prijslijst__prijs">${bedrag}${bij ? ` <small>${bij}</small>` : ''}</dd></div>`;
    const inhoud = `  <section class="prijskop">
    <div>
      <h1 class="kop-xl">${wissel(tt('pz.kop.actie', taal), tt('pz.kop', taal))}</h1>
      <p class="lood">${wissel(tt('pz.lood.actie', taal), tt('pz.lood', taal))}</p>
      <div class="knoppen">
        ${pijlknop('#vraag', t('pz.knop', taal))}
        <a class="knop knop--rand" href="${url(taal, 'reels')}#voorbeelden">${tt('reels.knop2', taal)}</a>
      </div>
    </div>
    <div class="bonvlak">
        ${h.ringen}
        ${bon}
    </div>
  </section>

  <section class="prijslijst">
    <h2 class="kop-l">${tt('pz.rest.kop', taal)}</h2>
    <dl>
      ${[
        rij(tt('pz.volgende', taal), tt('pz.volgende.tekst', taal), p(D.reel.prijs), tt('prijs.perreel', taal)),
        rij(tt('pz.ronde', taal), tt('pz.ronde.tekst', taal), p(D.reel.rondeprijs), tt('pz.perronde', taal)),
        rij(tt('dienst.week', taal), tt('pz.week.tekst', taal), `<small>${tt('prijs.vanaf', taal)}</small> ${p(D.week.weekprijs)}`, tt('prijs.permaand', taal)),
        rij(tt('pz.stad', taal), tt('pz.stad.tekst', taal), `<small>${tt('prijs.vanaf', taal)}</small> ${p(D.wereld.stad_vanaf)}`, tt('prijs.permaand', taal)),
        rij(tt('pz.maat', taal), tt('pz.maat.tekst', taal), `<span class="prijslijst__maat">${tt('prijs.maat', taal)}</span>`),
      ].join('\n      ')}
    </dl>
    <p class="prijslijst__voet">${tt('pz.voet', taal)} <a href="${url(taal, 'voorwaarden')}">${tt('nav.voorwaarden', taal)}</a></p>
  </section>

${marktBlok(taal)}  <section class="faq">
    <h2 class="kop-l">${tt('faq.kop', taal)}</h2>
    <div>
      ${[['pz.f1', ''], ['pz.f2', ''], ['pz.f3', ' alleen-actie'], ['faq.0', '']].map(([k, kl]) => `<details class="faq__vraag${kl}"><summary>${tt(`${k}.v`, taal)}</summary><p>${tt(`${k}.a`, taal)}</p></details>`).join('\n      ')}
    </div>
  </section>

${vraagBlok(taal, { dienst: 'reel', titel: 'vraag.kop.reel', rechts: mailregel(taal) })}${script(taal, false)}`;
    return pagina({
      taal, paginaId: 'prijzen', titel: t('pz.titel', taal), meta: t('pz.meta', taal, VARS), inhoud, ogBeeld: '/reels/deelbeeld.jpg',
      extraHoofd: ldBlok(dienstLd(taal, 'prijzen', t('dienst.reel', taal), t('pz.meta', taal, VARS), [[t('prijs.eerste', taal), D.reel.eerste], [t('dienst.reel', taal), D.reel.prijs]])),
    });
  }

  // ── vergelijking met één andere maker, met naam ─────────────────────────
  // Staat in src/vergelijk-wacht/ (niet in git) tot Peter ze online wil; lokaal te zien met EPEUROPE_MET_WACHT=1.
  function vergelijkPagina(V) {
    const taal = V.taal, pad = `/${taal}/${V.map}/${V.id}/`, vul2 = (x) => vast(esc(x.replace(/\{(\w+)\}/g, (_, k) => ({ ...VARS, ...actieVars(taal), naam: V.naam, datum: datum(V.nagekeken, taal) })[k] ?? `{${k}}`)));
    const inhoud = `  <section class="tegenkop">
    <h1 class="kop-xl">${vul2(V.kop)}</h1>
    <p class="lood">${vul2(V.lood)}</p>
  </section>
  <section class="tegen">
    <table>
      <thead><tr><td></td><th scope="col">${vul2(V.wij)}</th><th scope="col">${esc(V.naam)}</th></tr></thead>
      <tbody>
        ${V.rijen.map((r) => `<tr><th scope="row">${vul2(r.wat)}</th><td data-wie="${vul2(V.wij)}">${r.wijActie ? wissel(vul2(r.wijActie), vul2(r.wij)) : vul2(r.wij)}</td><td data-wie="${esc(V.naam)}">${vul2(r.zij)}</td></tr>`).join('\n        ')}
      </tbody>
    </table>
    <p class="tegen__bron">${vul2(V.bron)} <a href="${V.adres}" rel="noopener nofollow">${vul2(V.bronlink)}</a> ${vul2(V.band)} <a href="mailto:${MAIL}">${esc(MAIL)}</a></p>
  </section>
  <section class="kiezen">
    ${V.kiezen.map((k) => `<div><h2 class="kop-m">${vul2(k.kop)}</h2><ul class="vinklijst">${k.punten.map((x) => `<li>${ICOON.vink('#2E6B3E')}<span>${vul2(x)}</span></li>`).join('')}</ul></div>`).join('\n    ')}
  </section>

${vraagBlok(taal, { dienst: 'reel', titel: 'vraag.kop.reel', rechts: mailregel(taal) })}${script(taal, false)}`;
    return { pad, html: pagina({ taal, paginaId: 'prijzen', los: pad, titel: V.titel, meta: V.meta, inhoud, extraHoofd: V.wacht ? '  <meta name="robots" content="noindex">\n' : '' }) };
  }
  const vergelijkingen = () => (MET_WACHT && existsSync(join(WORTEL, 'src/vergelijk-wacht/vergelijk.json')) ? lees('src/vergelijk-wacht/vergelijk.json').paginas : []).map(vergelijkPagina);

  const ldBlok = (x) => `  <script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>\n`;
  const dienstLd = (taal, paginaId, naam, wat, bedragen) => ({
    '@context': 'https://schema.org', '@type': 'Service', name: naam, description: wat, url: `${SITE}${url(taal, paginaId)}`,
    areaServed: ['BE', 'NL', 'DE', 'FR'].map((c) => ({ '@type': 'Country', name: land(c, 'en') })),
    provider: { '@type': 'Organization', name: firma('bv').naam, vatID: firma('bv').btw, url: SITE, email: MAIL },
    ...(bedragen ? { offers: bedragen.map(([name, price]) => ({ '@type': 'Offer', name, priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'EUR', valueAddedTaxIncluded: false } })) } : {}),
  });

  // ── 3D-werelden ─────────────────────────────────────────────────────────
  function wereldPagina(taal) {
    const galerij = [['binnen', 'binnen', 1280, 800], ['plein', 'plein', 960, 640], ['showroom-binnen', 'tuin', 900, 600], ['rei', 'rei', 960, 640], ['schip', 'schip', 960, 640], ['waterhalle', 'hal', 960, 640]]
      .map(([b, a, w, hh]) => `<li><img src="/wereld/${b}.webp" width="${w}" height="${hh}" alt="${tt(`wereld.alt.${a}`, taal)}" loading="lazy" decoding="async"></li>`)
      .join('\n      ');
    const inhoud = `  <section class="wereldkop">
    <div class="wereldkop__tekst">
      <h1 class="kop-xl">${tt('wereld.kop', taal)}</h1>
      <div>
        <p class="lood">${tt('wereld.lood', taal)}</p>
        <div class="knoppen">
          ${pijlknop('#vraag', t('wereld.knop', taal))}
          <a class="knop knop--rand" href="${D.wereld.winkel_url}" rel="noopener">${tt('wereld.probeer', taal)}</a>
        </div>
      </div>
    </div>
    <div class="wereldkop__film">
      ${wereldfilm('stad', taal, t('wereld.alt.stad', taal), { smal: true, meteen: true })}
    </div>
  </section>

  <section class="sectie">
    <h2 class="kop-l op">${tt('wereld.keuze.kop', taal)}</h2>
    <div class="wereldkeuze">
      <article class="wereldkaart op">
        <div class="wereldkaart__beeld">${wereldbeeld('stad', t('wereld.alt.stad', taal), 1600, 900)}</div>
        <div class="wereldkaart__in">
          <h3>${tt('wereld.stad.kop', taal)}</h3>
          <p class="wereldkaart__prijs">${tt('prijs.vanaf', taal)} <strong>${prijs(D.wereld.stad_vanaf, taal)}</strong> ${tt('prijs.permaand', taal)} <span>${tt('wereld.stad.prijs', taal)}</span></p>
          <p>${tt('wereld.stad.tekst', taal)}</p>
          <ul class="vinklijst">
            ${lijst(['wereld.stad.1', 'wereld.stad.2', 'wereld.stad.3'], taal, '#2E6B3E')}
          </ul>
          <a class="knop knop--rand" href="${D.wereld.stad_url}" rel="noopener">${tt('wereld.stad.knop', taal)}</a>
        </div>
      </article>
      <article class="wereldkaart wereldkaart--bos op">
        <div class="wereldkaart__beeld">${wereldbeeld('showroom', t('wereld.alt.showroom', taal))}</div>
        <div class="wereldkaart__in">
          <h3>${tt('wereld.eigen.kop', taal)}</h3>
          <p class="wereldkaart__prijs"><strong>${tt('prijs.maat', taal)}</strong></p>
          <p>${tt('wereld.eigen.tekst', taal)}</p>
          <ul class="vinklijst">
            ${lijst(['wereld.eigen.1', 'wereld.eigen.2', 'wereld.eigen.3'], taal, '#F0A43A')}
          </ul>
          <a class="knop knop--amber" href="${D.wereld.showroom_url}" rel="noopener">${tt('wereld.eigen.knop', taal)}</a>
        </div>
      </article>
    </div>
  </section>

  <section class="sectie waarvoor">
    <h2 class="kop-l">${tt('wereld.voor.kop', taal)}</h2>
    <ul>
      ${[1, 2, 3, 4].map((n) => `<li class="op">${tt(`wereld.voor.${n}`, taal)}</li>`).join('\n      ')}
    </ul>
  </section>

  <ul class="wereldgalerij">
      ${galerij}
  </ul>

  <section class="sectie">
    <h2 class="kop-l">${tt('wereld.stappen.kop', taal)}</h2>
    <ol class="werkstappen werkstappen--vier">
      ${[1, 2, 3, 4].map((n) => `<li class="op"><h3>${tt(`wereld.s${n}.kop`, taal)}</h3><p>${tt(`wereld.s${n}.tekst`, taal)}</p></li>`).join('\n      ')}
    </ol>
  </section>

${vraagBlok(taal, { dienst: 'wereld', titel: 'vraag.kop.wereld', vb: 'vraag.bericht.vb.wereld', rechts: mailregel(taal) })}${script(taal, false)}`;
    return pagina({
      taal, paginaId: 'wereld', titel: t('wereld.titel', taal), meta: t('wereld.meta', taal), inhoud,
      extraHoofd: ldBlok(dienstLd(taal, 'wereld', t('dienst.wereld', taal), t('wereld.meta', taal))), ogBeeld: '/wereld/deelbeeld.jpg',
    });
  }

  // ── contact ─────────────────────────────────────────────────────────────
  function contactPagina(taal) {
    const bv = firma('bv');
    const rechts = `<dl class="contactlijst">
          <div><dt>${tt('contact.mail.kop', taal)}</dt><dd><a href="mailto:${MAIL}">${esc(MAIL)}</a><br>${tt('contact.mail.tekst', taal)}</dd></div>
          <div><dt>${tt('contact.offerte.kop', taal)}</dt><dd>${tt('contact.offerte.tekst', taal)} <a href="${url(taal, 'zakelijk')}#aanvraag">${tt('nav.cta', taal)}</a></dd></div>
          <div><dt>${tt('contact.bestelling.kop', taal)}</dt><dd>${tt('contact.bestelling.tekst', taal)}</dd></div>
          <div><dt>${tt('contact.firma.kop', taal)}</dt><dd>${esc(bv.naam)}, ${esc(bv.adres.slice(0, 2).join(', '))}<br>${esc(bv.btw_label)} ${esc(bv.btw)}</dd></div>
        </dl>`;
    return pagina({
      taal, paginaId: 'contact', titel: t('contact.titel', taal), meta: t('contact.meta', taal, VARS),
      inhoud: `${vraagBlok(taal, { titel: 'contact.kop', niveau: 'h1', rechts })}${script(taal, false)}`,
    });
  }

  // ── voorwaarden en privacy ──────────────────────────────────────────────
  const vul = (s) => esc(s)
    .replace(/\{(prijs|eerste|rondeprijs|weekprijs|actie)\}/g, '§$1§')
    .replace(/\{(\w+)\}/g, (_, k) => (VARS[k] !== undefined ? String(VARS[k]) : `{${k}}`))
    .replace(/support@e-woodproducts\.com/g, `<a href="mailto:${MAIL}">${MAIL}</a>`);

  function tekstPagina(taal, paginaId, sleutel, bron) {
    const T = bron[taal];
    const alinea = (a, tl) => (Array.isArray(a) ? `<ul>${a.map((x) => `<li>${vul(x)}</li>`).join('')}</ul>` : `<p>${vul(a)}</p>`).replace(/§(\w+)§/g, (_, k) => prijs(k === 'actie' ? A.prijs : VARS[k], tl).replace(' ', '&nbsp;'));
    const inhoud = `  <section class="paginakop">
    <div class="paginakop__tekst">
      <h1 class="kop-xl">${tt(`${sleutel}.kop`, taal)}</h1>
      <p class="lood">${tt(`${sleutel}.lood`, taal)}</p>
    </div>
  </section>
  <section class="leestekst">
    <nav aria-label="${tt(`${sleutel}.kop`, taal)}"><ol>${T.artikels.map((a, i) => `<li><a href="#a${i + 1}">${esc(a.kop)}</a></li>`).join('')}</ol></nav>
    <div>
      ${T.kort ? `<div class="inkort"><h2>${tt('vw.kort', taal)}</h2>${alinea(T.kort, taal)}</div>` : ''}
      ${T.artikels.map((a, i) => `<article id="a${i + 1}"><h2>${i + 1}. ${esc(a.kop)}</h2>${a.tekst.map((x) => alinea(x, taal)).join('\n        ')}</article>`).join('\n      ')}
      <p class="leestekst__versie">${tt('vw.versie', taal, { datum: datum(VERSIE, taal) })}</p>
    </div>
  </section>
`;
    return pagina({ taal, paginaId, titel: t(`${sleutel}.titel`, taal), meta: t(`${sleutel}.meta`, taal), inhoud });
  }

  return {
    REELS, FILMDELEN, bronmap, vergelijkingen: vergelijkingen(),
    bouwers: {
      start: startPagina, reels: reelsPagina, prijzen: prijzenPagina, wereld: wereldPagina, contact: contactPagina,
      voorwaarden: (taal) => tekstPagina(taal, 'voorwaarden', 'vw', VOORWAARDEN),
      privacy: (taal) => tekstPagina(taal, 'privacy', 'pv', PRIVACY),
    },
  };
}
