# Bern Bau

Website für eine **erfundene** Bau- und Renovationsfirma in Bern. Fiktives Portfolio-Projekt: keine echte Firma, keine echten Aufträge. Das Formular sendet nichts.

## Dateien

| Datei | Wofür |
|---|---|
| `index.html` | Startseite mit allen Texten und Zeichnungen (SVG, direkt im Code) |
| `impressum.html`, `datenschutz.html` | Rechtstexte als Vorlage. **Müssen Kunde und Fachperson prüfen.** |
| `404.html` | Seite für falsche Adressen |
| `assets/style.css` | Farben, Schrift, Layout. Farben stehen ganz oben unter `:root`. |
| `assets/main.js` | Menü, Haus-Umschalter, Formular |
| `assets/schibsted-grotesk.woff2` | Schrift (SIL Open Font License, siehe `schrift-lizenz.txt`) |
| `assets/vorschau.png` | Bild beim Teilen in WhatsApp, LinkedIn usw. |
| `netlify.toml` | Sicherheitsregeln für Netlify |
| `robots.txt`, `sitemap.xml` | Hinweise für Google |

Es gibt keinen Build-Schritt und keine Abhängigkeiten. Die Dateien lassen sich so hochladen, wie sie sind.

## Adresse

Die Website ist für `https://bern-bau-demo.netlify.app` eingerichtet. Bei einer anderen Adresse in allen HTML-Dateien, `robots.txt` und `sitemap.xml` ersetzen.

## Für einen echten Kunden umbauen

1. Demo-Balken oben (`class="demo"`), Hinweise im Fuss und unter dem Formular entfernen.
2. In jeder HTML-Datei die Zeile `<meta name="robots" content="noindex">` löschen. Erst dann nimmt Google die Seite auf. In `404.html` stehen lassen.
3. Firmenname, Adresse, Telefon, UID, Impressum und Datenschutz mit geprüften Angaben füllen.
4. Alle Zusagen mit dem Kunden abgleichen, zum Beispiel Ablauf, Einsatzgebiet und Asbestprüfung.
5. Formular aktivieren (unten) und strukturierte Daten ersetzen (unten).

### Formular mit Netlify Forms aktivieren (noch nicht getestet)

1. In `index.html` das Formular ergänzen:
   `<form id="formular" name="offerte" method="post" data-netlify="true" novalidate>`
   und direkt darunter `<input type="hidden" name="form-name" value="offerte">`.
2. In `assets/main.js` vor `form.hidden = true` das Senden einbauen und auf die Antwort warten. Nur bei Erfolg die Bestätigung zeigen, sonst eine Fehlermeldung:
   `const antwort = await fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form))});`
   Dafür muss die Funktion mit `async e =>` beginnen.
3. In Netlify die Formularerkennung einschalten und eine Benachrichtigung per E-Mail einrichten.
4. Bestätigungstext anpassen, Datenschutz ergänzen und mit einer eigenen Anfrage testen.

### Strukturierte Daten für eine echte Firma

Nur mit echten Angaben verwenden:

```json
{"@context":"https://schema.org","@type":"GeneralContractor","name":"FIRMENNAME","url":"https://DOMAIN","telephone":"TELEFON","address":{"@type":"PostalAddress","streetAddress":"STRASSE","postalCode":"PLZ","addressLocality":"Bern","addressCountry":"CH"},"areaServed":"Bern"}
```

## Wartung

- Texte: in `index.html` suchen und ersetzen.
- Farben: in `assets/style.css` unter `:root`.
- Alle paar Monate: Links, Formular, Kontaktdaten und Rechtstexte prüfen.
