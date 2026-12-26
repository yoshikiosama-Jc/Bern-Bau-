/* Bern Bau: Menü, Haus-Umschalter und Offertformular (Demo, sendet nichts). */
(() => {
  const $ = id => document.getElementById(id);

  // Menü auf kleinen Bildschirmen
  const menue = $('menue'), navi = $('navi');
  if (menue) {
    const setze = offen => {
      navi.classList.toggle('offen', offen);
      menue.setAttribute('aria-expanded', offen);
      menue.textContent = offen ? 'Schliessen' : 'Menü';
    };
    menue.addEventListener('click', () => setze(menue.getAttribute('aria-expanded') !== 'true'));
    navi.addEventListener('click', e => { if (e.target.closest('a')) setze(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menue.getAttribute('aria-expanded') === 'true') { setze(false); menue.focus(); }
    });
  }

  // Haus: Bestand, Umbau, Fertig
  const haus = $('haus-bild'), haustext = $('haus-text');
  const texte = {
    alt: 'So treffen wir ein Haus an: enge Küche, kaltes Dach, feuchter Keller.',
    plan: 'Unser Plan: Grau bleibt stehen. Gestrichelt kommt weg. Bronze ist neu.',
    neu: 'Offener Wohnraum, neues Bad, Büro unter dem Dach, trockener Keller.'
  };
  document.querySelectorAll('input[name=zustand]').forEach(r => r.addEventListener('change', () => {
    haus.setAttribute('class', 'z-' + r.value);
    haustext.textContent = texte[r.value];
  }));

  // Links wie "Offerte für Umbauten" wählen das Vorhaben im Formular vor
  document.querySelectorAll('[data-art]').forEach(a => a.addEventListener('click', () => {
    const r = $(a.dataset.art); if (r) r.checked = true;
  }));

  // Offertformular
  const form = $('formular'), danke = $('danke');
  if (!form) return;
  const regeln = {
    text: v => v.length >= 10 ? '' : 'Bitte beschreiben Sie Ihr Vorhaben in ein, zwei Sätzen.',
    ort: v => v ? '' : 'Bitte geben Sie PLZ oder Ort an.',
    name: v => v ? '' : 'Bitte geben Sie Ihren Namen an.',
    mail: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@beispiel.ch.',
    tel: v => !v || /^[+\d][\d\s()/.-]{8,}$/.test(v) ? '' : 'Bitte prüfen Sie die Telefonnummer oder lassen Sie das Feld leer.'
  };
  const pruefe = id => {
    const f = $(id), m = regeln[id](f.value.trim());
    $(id + '-fehler').textContent = m;
    if (m) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    return !m;
  };
  Object.keys(regeln).forEach(id => $(id).addEventListener('input', () => { if ($(id).hasAttribute('aria-invalid')) pruefe(id); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const falsch = Object.keys(regeln).filter(id => !pruefe(id));
    if (falsch.length) { $(falsch[0]).focus(); return; }
    const art = form.querySelector('input[name=vorhaben]:checked');
    const werte = [['Vorhaben', art.value], ['Ort', $('ort').value], ['Beschreibung', $('text').value], ['Name', $('name').value], ['E-Mail', $('mail').value], ['Telefon', $('tel').value]];
    const dl = $('angaben'); dl.textContent = '';
    werte.filter(w => w[1].trim()).forEach(([k, v]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v.trim(); dl.append(dt, dd);
    });
    form.hidden = true; danke.hidden = false; danke.focus();
  });
  $('zurueck').addEventListener('click', () => { danke.hidden = true; form.hidden = false; $('text').focus(); });
})();
