# Leistungsseiten – gemeinsame Vorgaben

Quelle: „Dienstleistungen inhalt.rtf“ (Content-Paket für die fünf Dienstleistungsseiten), aufgeteilt pro Seite. Die Seitentexte stehen in `01-…` bis `05-…`. Diese Datei enthält alles, was für alle fünf Seiten gilt.

## Übergreifende Unternehmensdaten

Als Grundlage dienen die Informationen der aktuellen MOSAG-Website: inhabergeführtes Unternehmen, Standort Darmstadt, persönlicher Kontakt zur Geschäftsführung sowie individuell vereinbarte Leistungen, Intervalle und Einsatzzeiten.

Preise, Referenzprojekte, besondere Zertifizierungen und nicht bestätigte Leistungen werden nicht erfunden.

Für das Schema: eine zentrale `LocalBusiness`-Entität und pro Leistungsseite eine eigene `Service`-Entität. Diese verweist über `provider` auf MOSAG.

Die Platzhalter `BASE_URL` und `PAGE_URL` in den Schemas werden durch die tatsächliche Produktionsdomain (`https://mosag-gebaeudeservice.de`) und die bestehende Seiten-URL ersetzt. Dadurch werden falsche Canonicals oder Änderungen bestehender URLs vermieden.

## Zentrales LocalBusiness-Schema

Gilt übergreifend für alle fünf Dienstleistungsseiten. Mit der bereits vorhandenen Unternehmensentität zusammenführen, keine zweite, konkurrierende Entität erzeugen.

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "BASE_URL/#business",
  "name": "MOSAG Gebäudeservice",
  "url": "BASE_URL/",
  "description": "Inhabergeführter Gebäudeservice aus Darmstadt für Unternehmen, Hausverwaltungen und Gewerbeimmobilien im Rhein-Main-Gebiet.",
  "telephone": "+491723103033",
  "email": "info@mosag-gebaeudeservice.de",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Moltkestraße 10",
    "postalCode": "64295",
    "addressLocality": "Darmstadt",
    "addressRegion": "Hessen",
    "addressCountry": "DE"
  },
  "areaServed": [
    { "@type": "City", "name": "Darmstadt" },
    { "@type": "Place", "name": "Rhein-Main-Gebiet" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Gebäudereinigung und Gebäudeservice",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@id": "BASE_URL/leistungen/baureinigung/#service" } },
      { "@type": "Offer", "itemOffered": { "@id": "BASE_URL/leistungen/praxisreinigung/#service" } },
      { "@type": "Offer", "itemOffered": { "@id": "BASE_URL/leistungen/fensterreinigung/#service" } },
      { "@type": "Offer", "itemOffered": { "@id": "BASE_URL/leistungen/unterhaltsreinigung/#service" } },
      { "@type": "Offer", "itemOffered": { "@id": "BASE_URL/leistungen/sonderreinigung/#service" } }
    ]
  }
}
```

## Implementierungsvorgaben (Prompt aus dem Content-Paket)

Implement the provided website copy, SEO metadata, internal links and JSON-LD schema on the corresponding existing MOSAG service page. The copy has already been written. You are responsible for implementation, not copywriting.

### Content
- Preserve the supplied German wording.
- Do not rewrite, expand, shorten or paraphrase the copy.
- Do not generate additional marketing text.
- Preserve short paragraphs, intentional sentence fragments, bold emphasis and the editorial writing style.
- Use the existing website design system.
- Display the main story as a readable editorial section.
- Distribute the remaining content across visually distinct sections.
- Render CTA labels as functional buttons, not ordinary body text.
- Keep all FAQ answers fully visible.

### SEO
- Preserve the existing URL.
- Implement the provided title and meta description.
- Ensure exactly one H1.
- Preserve the semantic H2 and H3 hierarchy.
- Ensure all content is present in the initial HTML.
- Implement a self-referencing canonical using the production domain.
- Resolve internal links against existing routes.
- Do not create additional competing service pages.
- Ensure all existing conversion tracking and contact forms remain functional.
- Only use the provided alt text if it accurately describes the actual image.

### Structured Data
- Inspect the existing JSON-LD implementation first.
- Replace BASE_URL and PAGE_URL with the correct absolute production URLs.
- Reuse the existing LocalBusiness entity ID where appropriate.
- Ensure every Service provider reference matches that entity ID.
- Merge existing verified business information and services rather than deleting them.
- Implement Service, WebPage and BreadcrumbList structured data.
- Ensure the breadcrumb hierarchy corresponds to existing pages.
- Do not generate fake ratings, reviews, prices, credentials or business information.
- Validate the resulting JSON-LD.

### Quality Control
- Check mobile responsiveness and readability.
- Check every internal link.
- Check metadata and canonical URLs.
- Check the rendered HTML and initial HTML source.
- Run the existing project build and tests.
- Report all modified files and validation results.
- Flag any factual inconsistencies without inventing replacements.

Do not deploy or publish without explicit approval.

## SEO-Abschlussprüfung (laut Content-Paket)

| Anforderung aus den SOPs | Status |
|---|---|
| Fünf individuelle Dienstleistungsseiten | Erstellt |
| Individuelle Story und Pain Points | Erstellt |
| Primäre und sekundäre Keywords | Definiert |
| H1, H2 und H3 | Definiert |
| Dienstleistung und Standort im Intro | Erfüllt |
| Acht FAQs pro Seite | Erstellt |
| Individuelle CTAs | Erstellt |
| Title und Meta Description | Erstellt |
| Interne Verlinkungsstruktur | Geplant |
| LocalBusiness und Service Schema | Erstellt |
| Lokale Relevanz | Eingearbeitet |
| Suchvolumen und Wettbewerbsanalyse | Nicht geprüft |
| Tatsächliche Wortanzahl je Seite | Nicht nachgezählt |
| Competitor Swap Test | Teilweise erfüllt |
| Echte Kundenreferenzen | Noch einzuholen |
| Individuelle Preise | Noch einzuholen |
| Technische Implementierung und Validierung | Ausstehend |

Bewusst anders als in den SOPs: keine 200 Zeichen langen Titles, keine unbelegten Superlative wie „Beste Reinigungsfirma“, keine erfundenen Preise oder Kundenaufträge. Die Alltagssituationen sind illustrative Beispiele. Die genannten Orte sind keine behaupteten Referenzaufträge.

## Offen / bestätigen lassen

- Konkrete Leistungen bei der Praxis- und Sonderreinigung von Mohamed bestätigen lassen.
- Echte Vorher-Nachher-Bilder, konkrete Kundenaufträge und Aussagen von Mohamed über seine Arbeitsweise einholen.
