# MOSAG Gebäudeservice – Webseitenprojekt

**Status: Entwurf / nicht veröffentlicht.** Astro + TypeScript + statische Seiten.

## Voraussetzungen
Node.js (aktuelle LTS-Version), npm.

## Lokal starten
```bash
npm install
npm run dev
```
Dann die angezeigte lokale Adresse öffnen (normalerweise http://localhost:4321).

## Produktionsbuild
```bash
npm run build
npm run preview
```

## GitHub
Den **Inhalt** dieses entpackten Ordners in das private Repository `mosag-website` hochladen. Keine `node_modules`- oder `dist`-Ordner hochladen. Die ZIP-Datei nicht als einzige Datei hochladen.

## Original-Logo
`public/images/mosag-logo.png` ist das Logo (freigestellt, transparenter Hintergrund) und wird im Header verwendet. `public/images/mosag-og.png` ist dieselbe Marke auf weißem Grund im Format 1200 × 630 für Social-Media-Vorschauen (`og:image`).

## Kontaktdaten und Texte
Zentral in `src/data/site.ts` ändern. Die Leistungsseiten werden aus dieser Datei erzeugt.

## Kontaktformular – wichtig
Gehostet wird bei **Vercel**. Das Formular `mosag-kontakt` (`src/components/ContactForm.astro`) schickt an die Vercel-Funktion `api/kontakt.js`. Sie prüft die Pflichtfelder und den Honeypot und versendet die Anfrage per **SMTP über das eigene Postfach** als E-Mail (Antworten gehen per Reply-To direkt an den Absender). Es gibt keinen Drittanbieter-Formulardienst, und Einsendungen werden nirgends gespeichert außer im Postfach.

Einrichtung in Vercel → Project → Settings → Environment Variables (Production), danach neu deployen:

| Variable | Beispiel |
|---|---|
| `SMTP_HOST` | Server des Mailanbieters, z. B. `mail.gmx.net` |
| `SMTP_PORT` | `587` (STARTTLS) oder `465` (SSL) |
| `SMTP_USER` | Login des Postfachs |
| `SMTP_PASS` | Passwort bzw. App-Passwort |
| `MAIL_TO` | Empfänger der Anfragen |
| `MAIL_FROM` | optional, Absenderadresse (Standard: `SMTP_USER`; muss beim Anbieter erlaubt sein) |

Danach mit einer echten Testanfrage prüfen (auch Spam-Ordner). Fehlen die Variablen, zeigt das Formular die Fehlermeldung mit Telefonnummer.

Das Formular steckt im CTA-Block am Ende jeder Seite (`#anfrage`) und auf `/kontakt/`. Mit JavaScript erscheint die Bestätigung auf der Seite, ohne JavaScript geht es nach dem Versand auf `/danke/`. Der frühere Fragen-Flow `/apply/` leitet per `vercel.json` auf `/kontakt/#anfrage` weiter.

## Domain
Die gewünschte Domain ist `mosag-gebaeudeservice.de`. Die Verfügbarkeit wurde **nicht** geprüft. Canonical URL und robots.txt sind darauf vorbereitet. Vor tatsächlichem Start prüfen.

## Rechtliches
`/impressum/` enthält die vom Auftraggeber mitgeteilten Angaben. Ob zusätzliche Pflichtangaben notwendig sind, muss vor Veröffentlichung geprüft werden. `/datenschutz/` ist **ausdrücklich ein Entwurf** und muss anhand der realen technischen Anbieter, Speicherfristen und Datenflüsse rechtlich ergänzt werden.

## SEO
Metatitel und -beschreibungen sind hinterlegt. Sitemap kann vor Veröffentlichung per Astro-Sitemap-Integration ergänzt werden; aktuell ist noch keine Sitemap eingebunden.

## Sicherheit
Siehe `SECURITY.md`. Sicherheitsheader (inkl. CSP) und Weiterleitungen stehen in `vercel.json`. Wenn Google Tag Manager/Analytics eingebunden werden, muss die CSP um deren Domains erweitert werden.
