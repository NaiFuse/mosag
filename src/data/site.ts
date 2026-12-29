export const site = {
 name: 'MOSAG', fullName: "Mo's Sauberer Authentischer Gebäudeservice",
 owner: 'Mohamed El Yassini', contactName: 'M. El Yassini',
 phoneDisplay: '+49 172 3103033', phoneHref: '+491723103033',
 email: 'info@mosag-gebaeudeservice.de', street: 'Moltkestraße 10', zipCity: '64295 Darmstadt',
 region: 'Rhein-Main-Gebiet', domain: 'mosag-gebaeudeservice.de',
 // Offizielle Profile: Links im Footer und sameAs im LocalBusiness-Schema (Base.astro)
 social: [
  {name: 'Facebook', url: 'https://www.facebook.com/mosag.gebaeudeservice'},
  {name: 'Instagram', url: 'https://www.instagram.com/mosag.gebaeudeservice'},
  {name: 'LinkedIn', url: 'https://www.linkedin.com/company/mosag-gebaeudeservice'}
 ],
 // Google-Tag-Manager-Container (z. B. 'GTM-ABC1234'). Leer = kein GTM. Wird nur nach Einwilligung geladen (CookieConsent.astro).
 gtmId: 'GTM-5HPK6F3Z' // enthält das Google-Tag G-E7TBRNKPVW (GA4, Konto „MOSAG Gebäudeservice“)
};
export const services = [
 {slug:'unterhaltsreinigung',name:'Unterhaltsreinigung',seoTitle:'Unterhaltsreinigung Darmstadt – wenn Sie regelmäßige Büroreinigung, Sanitärreinigung oder die Reinigung von Gemeinschaftsflächen in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'✦',teaser:'Saubere Arbeitswelten, die im Alltag überzeugen.',intro:'Regelmäßige Reinigung von Büro-, Geschäfts- und Gemeinschaftsflächen – abgestimmt auf Nutzungszeiten und Anforderungen.',items:['Büro- und Arbeitsbereiche','Sanitär- und Gemeinschaftsflächen','Laufende Pflege stark frequentierter Bereiche']},
 {slug:'bueroreinigung',name:'Büroreinigung',seoTitle:'Büroreinigung Darmstadt – wenn Sie eine feste Reinigungskraft fürs Büro, Reinigung außerhalb der Bürozeiten oder Teeküchen- und Sanitärreinigung in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'▦',teaser:'Saubere Büros, ohne dass Sie sich darum kümmern müssen.',intro:'Regelmäßige Reinigung von Arbeitsplätzen, Besprechungsräumen, Teeküchen und Sanitärräumen – mit festen Reinigungskräften, auch außerhalb Ihrer Bürozeiten.',items:['Arbeitsplätze, Böden und Besprechungsräume','Teeküchen und Sanitärräume','Reinigung außerhalb der Bürozeiten']},
 {slug:'baureinigung',name:'Baureinigung',seoTitle:'Baureinigung Darmstadt – wenn Sie Bauendreinigung, Reinigung nach Umbau und Renovierung oder Bauschlussreinigung vor der Übergabe in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'▧',teaser:'Bezugsfertig nach Neubau, Umbau oder Renovierung.',intro:'Gründliche Reinigung nach Bau-, Umbau- und Renovierungsarbeiten – damit Räume schnell und sauber bezogen werden können.',items:['Bauendreinigung vor Übergabe oder Bezug','Entfernen von Baustaub und Rückständen','Reinigung von Böden, Fenstern und Sanitärbereichen']},
 {slug:'praxisreinigung',name:'Praxisreinigung',seoTitle:'Praxisreinigung Darmstadt – wenn Sie Reinigung für Arztpraxen, Zahnarztpraxen oder Therapiepraxen außerhalb der Sprechzeiten in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'✚',teaser:'Saubere Praxisräume, auf die sich Patienten verlassen.',intro:'Regelmäßige Reinigung von Arzt-, Zahnarzt- und Therapiepraxen – abgestimmt auf Sprechzeiten und Ihre Hygienevorgaben.',items:['Wartebereich, Empfang und Flure','Behandlungsräume nach Absprache','Sanitärbereiche und Kontaktflächen']},
 {slug:'gastronomiereinigung',name:'Gastronomiereinigung',seoTitle:'Gastronomiereinigung Darmstadt – wenn Sie Restaurantreinigung, Küchenreinigung oder Kantinenreinigung nach Feierabend in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'◫',teaser:'Saubere Gasträume und Küchen, bevor die ersten Gäste kommen.',intro:'Reinigung von Restaurants, Cafés, Bars und Kantinen – nach Betriebsschluss oder vor der Öffnung, nach festem Reinigungsplan.',items:['Gasträume, Theken und Eingangsbereiche','Gastronomieküchen nach Reinigungsplan','Sanitärräume für Gäste und Personal']},
 {slug:'industriereinigung',name:'Industriereinigung',seoTitle:'Industriereinigung Darmstadt – wenn Sie Hallenreinigung, Lagerhallenreinigung oder Werkstattreinigung in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'▥',teaser:'Saubere Hallen, ohne dass Ihr Betrieb stillsteht.',intro:'Reinigung von Produktions- und Lagerhallen, Werkstätten und Nebenräumen – abgestimmt auf Schichten und Betriebsabläufe.',items:['Hallenböden, Laufwege und Lagerflächen','Werkstätten und Produktionsbereiche','Sozialräume, Umkleiden und Sanitärbereiche']},
 {slug:'umzugsreinigung',name:'Umzugsreinigung',seoTitle:'Umzugsreinigung Darmstadt – wenn Sie Endreinigung, Auszugsreinigung oder Reinigung zur Wohnungs- und Büroübergabe in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'⇄',teaser:'Saubere Räume für die Schlüsselübergabe.',intro:'Gründliche Reinigung leerstehender Büros, Gewerbeflächen und Wohnungen vor oder nach einem Umzug – abgestimmt auf Ihren Übergabetermin.',items:['Böden, Türen, Fenster und Sanitärbereiche','Küchen und Teeküchen','Termin passend zur Schlüsselübergabe']},
 {slug:'treppenhausreinigung',name:'Treppenhausreinigung',seoTitle:'Treppenhausreinigung Darmstadt – wenn Sie die Reinigung von Treppenhäusern, Eingangsbereichen und Handläufen für Hausverwaltungen in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'▤',teaser:'Ein gepflegter erster Eindruck für jede Immobilie.',intro:'Werterhaltende Reinigung von Eingängen, Treppenhäusern und gemeinschaftlich genutzten Verkehrsflächen.',items:['Treppen und Podeste','Eingangsbereiche','Handläufe und Kontaktflächen']},
 {slug:'fensterreinigung',name:'Fensterreinigung',seoTitle:'Fensterreinigung Darmstadt – wenn Sie Glasreinigung, Schaufensterreinigung oder die Reinigung von Glasfassaden in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'▣',teaser:'Klare Sicht und ein überzeugender Außenauftritt.',intro:'Professionelle Reinigung von Glasflächen für einen gepflegten Eindruck in gewerblichen Immobilien.',items:['Fenster und Glasflächen','Glasinnentüren und Trennwände','Individuell vereinbarte Reinigungsintervalle']},
 {slug:'winterdienst',name:'Winterdienst',seoTitle:'Winterdienst Darmstadt – wenn Sie Schneeräumung, Streudienst oder Winterdienst für Gewerbeflächen und Hausverwaltungen in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'❄',teaser:'Gut vorbereitet auf die kalte Jahreszeit.',intro:'Winterdienstleistungen für gewerbliche Außenflächen nach individueller Vereinbarung und örtlichen Anforderungen.',items:['Abstimmung der zu betreuenden Flächen','Saisonale Einsatzplanung','Dokumentation nach Vereinbarung']},
 {slug:'hausmeisterservice',name:'Hausmeisterservice',seoTitle:'Hausmeisterservice Darmstadt – wenn Sie Objektbetreuung, Objektkontrollen oder die Pflege von Außenanlagen in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'⌂',teaser:'Verlässliche Betreuung rund um Ihre Immobilie.',intro:'Unterstützende Objektbetreuung und regelmäßige Kontroll- und Pflegeaufgaben nach Absprache.',items:['Regelmäßige Objektkontrollen','Pflege gemeinschaftlicher Bereiche','Koordination vereinbarter Serviceaufgaben']},
 {slug:'grundreinigung',name:'Grundreinigung',seoTitle:'Grundreinigung Darmstadt – für Büros, Praxen und Gewerbe | MOSAG',icon:'◈',teaser:'Gründlich bis in Ecken und Fugen.',intro:'Gründliche Reinigung von Büros, Praxen und Gewerbeflächen – auch an den Stellen, die im Alltag liegen bleiben.',items:['Böden, Ränder und Ecken','Sanitärräume und Teeküchen','Türen, Heizkörper und Fensterbänke']},
 {slug:'haushaltsreinigung',name:'Haushaltsreinigung',seoTitle:'Haushaltsreinigung Darmstadt – auch als Haushaltshilfe | MOSAG',icon:'◇',teaser:'Eine saubere Wohnung, ohne den Samstag zu opfern.',intro:'Reinigung von Wohnungen und Häusern – regelmäßig oder einmalig, mit genau den Arbeiten, die Sie abgeben möchten.',items:['Bad, WC und Küche','Wohn- und Schlafräume, Böden und Innentreppen','Haushaltshilfe nach Absprache']},
 {slug:'solarreinigung',name:'Solarreinigung',seoTitle:'Solarreinigung Darmstadt – Photovoltaik und Solaranlagen | MOSAG',icon:'☀',teaser:'Wenn der Regen allein nicht mehr reicht.',intro:'Reinigung von Photovoltaik- und Solaranlagen an Wohnhäusern und Gewerbeobjekten – nach Klärung von Zugang, Zustand und Herstellerangaben.',items:['Photovoltaikmodule und Solarkollektoren','Staub, Pollen und Vogelkot','Zugang und Umfang nach Absprache']},
 {slug:'sonderreinigung',name:'Sonderreinigung',seoTitle:'Sonderreinigung Darmstadt – wenn Sie Polsterreinigung, Desinfektionsreinigung oder Hilfe bei hartnäckigen Verschmutzungen in Ihrer Nähe suchen, ist MOSAG Gebäudeservice die richtige Wahl',icon:'✧',teaser:'Besondere Aufgaben brauchen passende Lösungen.',intro:'Individuell geplante Reinigungsleistungen außerhalb des üblichen Turnus – passend zum Objekt und Bedarf.',items:['Reinigung bei besonderem Anlass','Individuelle Objektbesichtigung','Leistungsumfang nach Angebot']}
];

/** Vollständige Leistungsliste laut Inhaber (15.12.2026). MOSAG bietet nur diese Leistungen an. `slug` = passende Leistungsseite. */
export const allServices: {title: string; items: {name: string; slug?: string}[]}[] = [
 {title:'Regelmäßige Gebäudereinigung',items:[
  {name:'Gebäudereinigung'},{name:'Unterhaltsreinigung',slug:'unterhaltsreinigung'},{name:'Büroreinigung',slug:'bueroreinigung'},{name:'Gewerbereinigung'},
  {name:'Treppenhausreinigung',slug:'treppenhausreinigung'},{name:'Reinigung von Mehrmieterobjekten'},{name:'Sanitärreinigung'},{name:'Hygienereinigung'},{name:'Kellerreinigung'},{name:'Reinigungskraft'}]},
 {title:'Glas und Fenster',items:[
  {name:'Glas- und Fensterreinigung',slug:'fensterreinigung'},{name:'Glas- und Rahmenreinigung'},{name:'Glas- und Spiegelreinigung'},{name:'Wintergarten-Reinigung'},{name:'Solar- und Photovoltaikreinigung',slug:'solarreinigung'}]},
 {title:'Bau und Umzug',items:[
  {name:'Baureinigung',slug:'baureinigung'},{name:'Bauendreinigung'},{name:'Baufeinreinigung'},{name:'Umzugsreinigung',slug:'umzugsreinigung'}]},
 {title:'Branchen und Einrichtungen',items:[
  {name:'Praxisreinigung',slug:'praxisreinigung'},{name:'Reinigung medizinischer Einrichtungen'},{name:'Industriereinigung',slug:'industriereinigung'},
  {name:'Gastronomiereinigung',slug:'gastronomiereinigung'},{name:'Restaurantreinigung'},{name:'Küchenreinigung'},{name:'Hotelreinigung'},{name:'Zimmerreinigung'},
  {name:'Kitareinigung'},{name:'Schul- und Campusreinigung'},{name:'Laden- und Marktreinigung'},{name:'Reinigung von Fitnessstudios und Sportzentren'},
  {name:'Kinoreinigung'},{name:'Stadionreinigung'},{name:'Eventreinigung'},{name:'Parkhausreinigung'}]},
 {title:'Sonder- und Spezialreinigung',items:[
  {name:'Sonderreinigung',slug:'sonderreinigung'},{name:'Grundreinigung',slug:'grundreinigung'},{name:'Desinfektionsreinigung'},{name:'Polsterreinigung'},{name:'Steinreinigung'},{name:'Hochdruckreinigung'},{name:'Graffitientfernung'}]},
 {title:'Außenanlagen und Hausmeister',items:[
  {name:'Hausmeisterservice',slug:'hausmeisterservice'},{name:'Facility Management'},{name:'Winterdienst',slug:'winterdienst'},{name:'Außenanlagenreinigung'},{name:'Hofreinigung'},{name:'Terrassenreinigung'},
  {name:'Rasenmähen und Rasenpflege'},{name:'Heckenschnitt'},{name:'Unkrautentfernung'},{name:'Moosentfernung'}]},
 {title:'Entrümpelung und Entsorgung',items:[
  {name:'Entrümpelung'},{name:'Haushaltsauflösung'},{name:'Betriebsauflösung'},{name:'Messie-Wohnung'},{name:'Entsorgung'},{name:'Müllbeseitigung'}]},
 {title:'Privathaushalt',items:[{name:'Haushaltsreinigung',slug:'haushaltsreinigung'},{name:'Haushaltshilfe',slug:'haushaltsreinigung'}]}
];

/**
 * Foto-Slots der Startseite.
 * Es liegen noch keine echten MOSAG-Fotos vor. Solange `src` leer ist, zeigt die Seite
 * einen deutlich gekennzeichneten Platzhalter. Zum Austauschen: Foto nach
 * public/images/ legen und hier z. B. src: '/images/hero.jpg' eintragen.
 */
export type PhotoSlot = { src?: string; srcset?: string; alt: string; note: string; credit?: string; creditHref?: string };
export const photos: Record<string, PhotoSlot> = {
 hero: {
  src: '/images/hero-hochzeitsturm-himmel-1280.jpg',
  srcset: '/images/hero-hochzeitsturm-himmel-1280.jpg 1280w, /images/hero-hochzeitsturm-himmel-1920.jpg 1920w',
  alt: 'Hochzeitsturm (Fünffingerturm) auf der Mathildenhöhe in Darmstadt vor blauem Himmel',
  note: 'Hero – Hochzeitsturm Darmstadt',
  credit: 'Foto: Tilman2007 · CC BY-SA 4.0 · Himmel erweitert',
  creditHref: 'https://commons.wikimedia.org/wiki/File:Mathildenh%C3%B6he,_Hochzeitsturm_Darmstadt_20200902_011.jpg'
 },
 unterhaltsreinigung: { src: '/images/leistungen/unterhaltsreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Empfangstheke, Boden und Glaswand in einem Bürogebäude', note: 'Unterhaltsreinigung im Büro' },
 treppenhausreinigung: { src: '/images/leistungen/treppenhausreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Treppe, Handlauf und Glastür im Treppenhaus', note: 'Treppenhausreinigung' },
 baureinigung: { src: '/images/leistungen/baureinigung.webp', alt: 'Gereinigte Gewerbefläche nach Bauarbeiten in Darmstadt', note: 'Baureinigung nach Fertigstellung', credit: 'Foto: CleaningNJanitorial · CC BY-SA 4.0 · Ausschnitt', creditHref: 'https://commons.wikimedia.org/wiki/File:Post_Construction_Cleaning.jpg' },
 praxisreinigung: { src: '/images/leistungen/praxisreinigung.webp', alt: 'Gereinigter Wartebereich einer Arztpraxis', note: 'Praxisreinigung im Behandlungsraum', credit: 'Foto: Shixart1985 · CC BY 2.0', creditHref: 'https://commons.wikimedia.org/wiki/File:Modern_medical_examination_room.jpg' },
 fensterreinigung: { src: '/images/leistungen/fensterreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Glasfassade und Eingangstüren mit Fensterabzieher', note: 'Fensterreinigung an Glasfläche' },
 winterdienst: { src: '/images/leistungen/winterdienst-mosag.webp', alt: 'Winterdienstkräfte räumen Schnee und streuen vor einem Bürogebäude', note: 'Winterdienst auf Außenfläche' },
 bueroreinigung: { src: '/images/leistungen/unterhaltsreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Empfangstheke, Boden und Glaswand in einem Bürogebäude', note: 'Büroreinigung (vorläufig Foto der Unterhaltsreinigung)' },
 gastronomiereinigung: { src: '/images/leistungen/sonderreinigung-mosag.webp', alt: 'Reinigungskräfte bei der Grundreinigung einer Großküche mit Einscheibenmaschine', note: 'Gastronomiereinigung (vorläufig Foto der Sonderreinigung)' },
 industriereinigung: { src: '/images/leistungen/baureinigung.webp', alt: 'Gereinigte Gewerbefläche nach Bauarbeiten in Darmstadt', note: 'Industriereinigung', credit: 'Foto: CleaningNJanitorial · CC BY-SA 4.0 · Ausschnitt', creditHref: 'https://commons.wikimedia.org/wiki/File:Post_Construction_Cleaning.jpg' },
 umzugsreinigung: { src: '/images/leistungen/fensterreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Glasfassade und Eingangstüren mit Fensterabzieher', note: 'Umzugsreinigung (vorläufig Foto der Fensterreinigung)' },
 hausmeisterservice: { src: '/images/leistungen/hausmeisterservice-mosag.webp', alt: 'Hausmeister wechseln Leuchtmittel und warten Türen im Foyer', note: 'Hausmeisterservice im Objekt' },
 sonderreinigung: { src: '/images/leistungen/sonderreinigung-mosag.webp', alt: 'Reinigungskräfte bei der Grundreinigung einer Großküche mit Einscheibenmaschine', note: 'Sonderreinigung / Grundreinigung' },
 grundreinigung: { src: '/images/leistungen/sonderreinigung-mosag.webp', alt: 'Reinigungskräfte bei der Grundreinigung einer Großküche mit Einscheibenmaschine', note: 'Grundreinigung (vorläufig Foto der Sonderreinigung)' },
 haushaltsreinigung: { src: '/images/leistungen/unterhaltsreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Empfangstheke, Boden und Glaswand in einem Bürogebäude', note: 'Haushaltsreinigung (vorläufig Foto der Unterhaltsreinigung)' },
 solarreinigung: { src: '/images/leistungen/fensterreinigung-mosag.webp', alt: 'Reinigungskräfte reinigen Glasfassade und Eingangstüren mit Fensterabzieher', note: 'Solarreinigung (vorläufig Foto der Fensterreinigung)' },
 process: { alt: 'Gemeinsame Objektbesichtigung vor Angebotserstellung', note: 'Objektbesichtigung / Beratungsgespräch' },
 about1: { alt: 'Reinigungskräfte bei der Arbeit', note: 'Team / Inhaber bei der Arbeit (Hochformat)' },
 about2: { alt: 'Reinigungsausstattung von MOSAG', note: 'Arbeitsmaterial / Ausstattung' },
 about3: { alt: 'Gepflegter Eingangsbereich nach der Reinigung', note: 'Ergebnis: gepflegter Eingangsbereich' },
 values: { alt: 'MOSAG-Mitarbeiter vor einem betreuten Objekt in Darmstadt', note: 'Team- oder Arbeitsfoto (Hochformat)' }
};


/** Orte im Einsatzgebiet (Luftlinie ab Moltkestraße 10, gerundet). Ortsseite entsteht, sobald src/data/orte/<slug>.md existiert. */
/** Gruppen für das Ortsverzeichnis auf /einsatzgebiet/ (Kreiszugehörigkeit, Stand 2026; Hanau seit 1.1.2026 kreisfrei) */
export const districts = [
 {id:'DA',name:'Landkreis Darmstadt-Dieburg'},
 {id:'GG',name:'Kreis Groß-Gerau'},
 {id:'OF',name:'Kreis Offenbach'},
 {id:'HP',name:'Kreis Bergstraße'},
 {id:'RM',name:'Weitere Städte im Rhein-Main-Gebiet'}
] as const;
export const towns = [
 {slug:'weiterstadt',name:'Weiterstadt',km:6,district:'DA'},
 {slug:'muehltal',name:'Mühltal',km:6,district:'DA'},
 {slug:'griesheim',name:'Griesheim',km:6,district:'DA'},
 {slug:'rossdorf',name:'Roßdorf',km:8,district:'DA'},
 {slug:'pfungstadt',name:'Pfungstadt',km:8,district:'DA'},
 {slug:'ober-ramstadt',name:'Ober-Ramstadt',km:8,district:'DA'},
 {slug:'erzhausen',name:'Erzhausen',km:9,district:'DA'},
 {slug:'messel',name:'Messel',km:10,district:'DA'},
 {slug:'seeheim-jugenheim',name:'Seeheim-Jugenheim',km:12,district:'DA'},
 {slug:'gross-zimmern',name:'Groß-Zimmern',km:13,district:'DA'},
 {slug:'langen',name:'Langen',km:13,district:'OF'},
 {slug:'gross-gerau',name:'Groß-Gerau',km:13,district:'GG'},
 {slug:'reinheim',name:'Reinheim',km:14,district:'DA'},
 {slug:'dieburg',name:'Dieburg',km:14,district:'DA'},
 {slug:'moerfelden-walldorf',name:'Mörfelden-Walldorf',km:14,district:'GG'},
 {slug:'muenster-hessen',name:'Münster (Hessen)',km:16,district:'DA'},
 {slug:'dreieich',name:'Dreieich',km:17,district:'OF'},
 {slug:'gross-umstadt',name:'Groß-Umstadt',km:20,district:'DA'},
 {slug:'bensheim',name:'Bensheim',km:21,district:'HP'},
 {slug:'ruesselsheim',name:'Rüsselsheim am Main',km:22,district:'GG'},
 {slug:'babenhausen',name:'Babenhausen',km:24,district:'DA'},
 {slug:'offenbach',name:'Offenbach am Main',km:27,district:'RM'},
 {slug:'frankfurt',name:'Frankfurt am Main',km:27,district:'RM'},
 {slug:'mainz',name:'Mainz',km:31,district:'RM'},
 {slug:'hanau',name:'Hanau',km:35,district:'RM'},
 {slug:'wiesbaden',name:'Wiesbaden',km:37,district:'RM'}
];
