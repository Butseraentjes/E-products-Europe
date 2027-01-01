/* Gedeeld door de start, reels, 3D-werelden en contact: filmpjes, keuzelijst en het korte formulier. */
(function () {
  var d = document;
  var rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zuinig = navigator.connection && navigator.connection.saveData;
  var smal = window.matchMedia('(max-width: 720px)').matches;

  // ── stille filmpjes: laden en spelen alleen als ze in beeld zijn ──────────
  var loops = d.querySelectorAll('video[data-loop]');
  if (!rustig && !zuinig && 'IntersectionObserver' in window) {
    var oog = new IntersectionObserver(function (regels) {
      regels.forEach(function (r) {
        var f = r.target;
        if (r.isIntersecting) {
          if (!f.src) f.src = (smal && f.dataset.loopSmal) || f.dataset.loop;
          var p = f.play(); if (p) p.catch(function () {});
        } else if (!f.paused) f.pause();
      });
    }, { threshold: 0.25 });
    loops.forEach(function (f) {
      f.addEventListener('playing', function () { f.classList.add('speelt'); });
      oog.observe(f);
    });
  }

  // ── keuzelijst op de start: kies een dienst, het podium volgt ─────────────
  var keuzes = d.querySelectorAll('[data-keuze]');
  keuzes.forEach(function (k) {
    k.addEventListener('click', function () {
      var id = k.dataset.keuze;
      keuzes.forEach(function (x) { x.setAttribute('aria-expanded', String(x === k)); });
      d.querySelectorAll('[data-podium]').forEach(function (p) { p.hidden = p.dataset.podium !== id; });
    });
  });

  // ── rij met films: pijltjes ───────────────────────────────────────────────
  d.querySelectorAll('[data-schuif]').forEach(function (b) {
    b.addEventListener('click', function () {
      var rij = d.getElementById(b.getAttribute('aria-controls'));
      rij.scrollBy({ left: Number(b.dataset.schuif) * rij.clientWidth * 0.8, behavior: rustig ? 'auto' : 'smooth' });
    });
  });

  // ── film met geluid, in een venster ───────────────────────────────────────
  var venster = d.getElementById('filmvenster');
  if (venster && venster.showModal) {
    var film = venster.querySelector('video');
    d.querySelectorAll('[data-film]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        film.src = b.dataset.film;
        film.poster = b.dataset.beeld;
        d.getElementById('filmtitel').textContent = b.dataset.titel;
        d.getElementById('filmwat').textContent = b.dataset.wat;
        venster.showModal();
        var p = film.play(); if (p) p.catch(function () {});
      });
    });
    venster.addEventListener('close', function () { film.pause(); film.removeAttribute('src'); film.load(); });
    venster.addEventListener('click', function (e) {
      if (e.target === venster || e.target.closest('[data-sluit]')) venster.close();
    });
  }

  // ── kort formulier ────────────────────────────────────────────────────────
  var form = d.getElementById('vraagFormulier');
  if (!form) return;
  var T = JSON.parse(d.getElementById('vraagTekst').textContent);
  var fout = d.getElementById('vraagFout');
  var knop = d.getElementById('vraagKnop');
  var hint = d.getElementById('meubelHint');
  var vakjes = form.querySelectorAll('input[name="dienst"]');

  function toonHint() { hint.hidden = !form.querySelector('input[name="dienst"][value="meubel"]:checked'); }
  // Wie van een dienst komt (?dienst=reel), hoeft niets meer aan te duiden.
  var vooraf = new URLSearchParams(location.search).get('dienst');
  if (vooraf) vakjes.forEach(function (x) { x.checked = x.value === vooraf; });
  vakjes.forEach(function (x) { x.addEventListener('change', toonHint); });
  toonHint();

  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') && e.target.checkValidity()) e.target.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    fout.hidden = true;
    var leeg = [];
    form.querySelectorAll('[required]').forEach(function (v) {
      var ok = v.checkValidity() && v.value.trim() !== '';
      if (ok) v.removeAttribute('aria-invalid');
      else { v.setAttribute('aria-invalid', 'true'); leeg.push(v); }
    });
    if (leeg.length) {
      fout.textContent = T.leeg + ' ' + leeg.map(function (v) { return T.velden[v.name]; }).join(', ') + '.';
      fout.hidden = false;
      leeg[0].focus();
      return;
    }
    var fd = new FormData(form);
    var diensten = fd.getAll('dienst');
    var bedrijf = (fd.get('bedrijf') || '').trim();
    var naam = fd.get('naam').trim();
    var email = fd.get('email').trim();
    knop.disabled = true;
    knop.textContent = T.bezig;
    fetch(T.api, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'dienst', taal: T.taal, diensten: diensten,
        organisatie: bedrijf || naam, bedrijf: bedrijf, naam: naam, email: email,
        land: fd.get('land') || 'XX',
        producten: 'Dienst: ' + (diensten.map(function (x) { return T.diensten[x]; }).join(', ') || T.diensten.anders),
        bericht: fd.get('bericht')
      })
    })
      .then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
      .then(function (u) {
        if (!u || !u.ok) throw new Error('geweigerd');
        form.hidden = true;
        var blok = d.getElementById('vraagGelukt');
        d.getElementById('vraagGeluktTekst').textContent = T.gelukt.replace('{email}', email).replace('{nummer}', u.nummer);
        blok.hidden = false;
        blok.focus();
      })
      .catch(function () {
        // Geen valse bevestiging: ging het mis, dan zeggen we dat en geven we het e-mailadres.
        var deel = T.mislukt.split('{email}');
        fout.textContent = deel[0];
        var a = d.createElement('a'); a.href = 'mailto:' + T.mail; a.textContent = T.mail;
        fout.appendChild(a); fout.appendChild(d.createTextNode(deel[1] || ''));
        fout.hidden = false;
        knop.disabled = false;
        knop.textContent = T.verstuur;
      });
  });
})();
