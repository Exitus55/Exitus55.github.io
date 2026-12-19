# KI-Pfoten & Pixel – Portal-Website

100 % statische Portal-Website (HTML5, CSS3, Vanilla JS) für **KI-Pfoten & Pixel** –
gehostet über GitHub Pages unter <https://exitus55.github.io>.

## Lokale Vorschau

```powershell
cd C:\Users\mbock\Desktop\Projekte_KI\KI-Pfoten-und-Pixel
python -m http.server 8080
# dann http://127.0.0.1:8080/ im Browser öffnen
```

## Inhalte erweitern (in Sekunden)

Alle Projekte, Workflows, Videos/Reels und Lern-Module liegen zentral in
`js/content-data.js`. Dort stehen oben im Kommentarblock die Pflichtfelder und
Beispiele für neue Einträge. Einfach ein Objekt in der passenden Liste ergänzen –
Filter, Karten und Zähler aktualisieren sich automatisch.

- **Filter:** `Alle` · `KI-Assistenten` · `ComfyUI & Medien` · `IT & Automation` · `In Planung`
- **Projekte:** `SITE_DATA.projects`
- **Workflows & Tools:** `SITE_DATA.workflows`
- **Videos & Socials:** `SITE_DATA.videos`
- **Lern-Hub:** `SITE_DATA.learn`
- **Kontaktformular:** `SITE_DATA.contact`

## Vor dem Livegang ersetzen

1. **Kontaktformular:** In `js/content-data.js` unter `contact` den echten
   Web3Forms-Key (`web3formsAccessKey`) oder Formspree-Endpoint
   (`formspreeEndpoint`) und die `fallbackEmail` eintragen. Bis dahin zeigt das
   Formular einen Hinweis und der `mailto:`-Fallback ist vorbefüllt.
2. **Impressum & Datenschutz:** In `impressum.html` und `datenschutz.html` die
   orangefarbenen Platzhalter (`[VOR- UND NACHNAME]`, `[STRASSE UND HAUSNUMMER]`,
   `[PLZ ORT]`, `DEINE_EMAIL@example.com`) durch echte Angaben ersetzen.
3. **Social-Links:** In `js/content-data.js` unter `videos.socials` ggf. die
   konkreten Kanal-/Profil-URLs statt der Plattform-Startseiten eintragen.

## Struktur

```
index.html          Startseite mit Hero, Projekten, Workflows, Videos, Lern-Hub, Kontakt
impressum.html      Impressum (Platzhalter für Deutschland)
datenschutz.html    Datenschutzerklärung (Platzhalter für Deutschland)
css/style.css       Dunkles Cyber-/HUD-Design (#050b14, #00f0ff, #ff6b35)
js/content-data.js  Zentrale Inhaltsdaten (Projekte, Workflows, Videos, Lernen, Kontakt)
js/app.js           Filter, Rendering, Navigation, Formular-Logik
assets/favicon.svg  Favicon (Pfote + Pixel)
robots.txt / sitemap.xml
```

## Deployment

Das Repository `Exitus55/Exitus55.github.io` wird über GitHub Pages aus dem
Branch `main` (Ordner `/`) veröffentlicht: <https://exitus55.github.io>.
