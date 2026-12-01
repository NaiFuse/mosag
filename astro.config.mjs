import { defineConfig } from 'astro/config';
import fs from 'node:fs';

// Links auf Ortsseiten (/einsatzgebiet/<slug>/), deren Text in src/data/orte/ noch fehlt,
// werden beim Build zu normalem Text. Sobald die Ortsseite existiert, ist der Link automatisch aktiv.
function unlinkMissingTowns() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'a') {
          const m = String(child.properties?.href ?? '').match(/^\/einsatzgebiet\/([a-z0-9-]+)\/$/);
          if (m && !fs.existsSync(new URL(`./src/data/orte/${m[1]}.md`, import.meta.url))) {
            return { type: 'element', tagName: 'span', properties: {}, children: child.children };
          }
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}

// Interne Platzhalter wie [BESTÄTIGEN: …] oder [RECHTLICH PRÜFEN] bleiben im Markdown stehen
// (damit sie auffindbar sind), erscheinen aber nicht auf der Website. Leere Absätze/Listenpunkte entfallen.
const PLACEHOLDER = /\s*\[(?:BESTÄTIGEN|RECHTLICH PRÜFEN)[^\]]*\]/g;
function hidePlaceholders() {
  const isEmpty = (n) => n.type === 'element' && ['p', 'li'].includes(n.tagName) &&
    n.children.every((c) => (c.type === 'text' && !c.value.trim()) || (c.type === 'element' && c.tagName !== 'br' && isEmpty({ ...c, tagName: 'p' })));
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      for (const child of node.children) {
        if (child.type === 'text') child.value = child.value.replace(PLACEHOLDER, '');
        else walk(child);
      }
      node.children = node.children.filter((c) => !isEmpty(c));
    };
    walk(tree);
  };
}

// Leistungsseiten mit `pageStyle: editorial` (src/data/articles/): jeder H2-Abschnitt wird ein eigener,
// vollbreiter <section>-Block. Der erste ist die Story, danach abwechselnd hell/grau, FAQ eigens markiert.
function sectionizeArticles() {
  const el = (tagName, className, children) => ({ type: 'element', tagName, properties: { className }, children });
  return (tree, file) => {
    if (file.data?.astro?.frontmatter?.pageStyle !== 'editorial') return;
    const groups = [];
    for (const node of tree.children) {
      if (node.type === 'element' && node.tagName === 'h2') groups.push([]);
      if (!groups.length) groups.push([]);
      groups[groups.length - 1].push(node);
    }
    const text = (n) => n.type === 'text' ? n.value : (n.children ?? []).map(text).join('');
    tree.children = groups.map((children, i) => {
      const cls = ['svc-section'];
      if (i === 0) cls.push('svc-story');
      else if (i % 2 === 0) cls.push('section-muted'); // Formular (grau) folgt auf die Story, danach hell zuerst
      const h2 = children.find((n) => n.tagName === 'h2');
      if (h2 && text(h2).startsWith('Häufig gestellte Fragen')) cls.push('svc-faq');
      return el('section', cls, [el('div', ['container'], [el('div', ['service-article'], children)])]);
    });
  };
}

export default defineConfig({
  site: 'https://mosag-gebaeudeservice.de',
  output: 'static',
  // Skripte immer als eigene Datei ausgeben: die CSP (public/_headers) erlaubt nur script-src 'self', keine Inline-Skripte
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: { rehypePlugins: [unlinkMissingTowns, hidePlaceholders, sectionizeArticles] }
});
