# MOSAG Gebäudeservice — Brand & Styling Guide

> **For the AI model reading this:** You are making social media and meta graphics (Open Graph banners, cover images, profile pictures, post templates) for MOSAG. Follow this guide exactly. Every graphic should look like it was cut out of the website mosag-gebaeudeservice.de: light, calm and spacious, with one strong blue accent. When this guide and your own taste disagree, follow the guide.

---

## 1. The brand at a glance

| | |
|---|---|
| **Name** | MOSAG (always all caps). Full form: *Mo's Sauberer Authentischer Gebäudeservice* |
| **Descriptor** | MOSAG Gebäudeservice · Darmstadt |
| **What they do** | Commercial building cleaning (Gebäudereinigung) for offices, medical practices, stairwells, windows, construction cleanup, winter service and caretaking |
| **Where** | Darmstadt and the Rhein-Main-Gebiet (Hesse, Germany) |
| **Audience** | Businesses, medical practices, property managers (Hausverwaltungen) and public institutions. B2B, German-speaking |
| **Positioning** | An owner-run local cleaning company: reliable and personal, the service you *don't have to chase* |
| **Personality** | Trustworthy · tidy · calm · modern · personal · local. **Not** cheap, loud, cute or "corporate generic" |
| **Language** | German. Formal "Sie", never "du" |

### The core visual idea: the five bars
The logo mark is **five vertical bars with rounded tops**, rising to the tallest one in the middle (heights about 45 % · 70 % · 100 % · 70 % · 45 %). It echoes the **Hochzeitsturm** ("five-finger tower") on Darmstadt's Mathildenhöhe, the city's best-known landmark, which is also the website's hero image. So the mark means **local roots + a building + upward quality**. Use this motif with care. It is the strongest brand device you have.

---

## 2. Logo

**Construction:** the five-bar mark sits centered above the wordmark **MOSAG**: a heavy, wide, geometric sans-serif in all caps. The **A has no crossbar** (it looks like an upside-down V or a Λ). The wordmark is about 2.5× as wide as the mark.

**Colour versions:**
| Version | Mark | Wordmark | Use on |
|---|---|---|---|
| **Primary (original)** | Logo blue `#0157A3` | Deep navy `#021A2F` | White / off-white backgrounds |
| **Light / reversed** | White | White | Brand blue `#2864FF`, navy or dark photos |
| **Mono dark** | Navy `#021A2F` | Navy `#021A2F` | Single-colour needs |

**App icon / favicon version** (the basis for profile pictures): a rounded square in **`#2864FF`** (corner radius = 25 % of the side), with the five bars in **white** centred inside, standing on a shared baseline. No wordmark.

**Rules**
- Never redraw, retype or "improve" the wordmark. If you can't place the real logo file, leave a clearly marked empty space for it rather than inventing letterforms. (Image generators in particular: **do not render the MOSAG logo or text yourself** unless told to. Leave clean empty space for it to be added later.)
- Keep clear space around the logo of at least the height of the tallest bar.
- Don't stretch it, rotate it, outline it, add drop shadows or gradients, or put it on busy photo areas.
- Don't recolour the bars in anything but logo blue, brand blue, navy or white.
- Minimum size: wordmark at least 120 px wide on screen.

Logo files in the repo: `public/images/mosag-logo.png` (colour, transparent), `public/images/mosag-logo-light.png` (white), `public/favicon.svg` (icon).

---

## 3. Colour

The website is **warm off-white + near-black text + one electric blue**. Blue is the only "colour". Use it for accents, not to flood everything (except on intentional blue-panel designs, see §6).

| Role | Name | Hex | Notes |
|---|---|---|---|
| **Primary accent** | MOSAG Blue | **`#2864FF`** | Buttons, highlighted words, full-bleed blue panels, icon background |
| Accent hover / deep | Blue Deep | `#1550E6` | Second tone next to the primary blue |
| Logo blue | Logo Blue | `#0157A3` | Only inside the original logo |
| Logo navy | Navy | `#021A2F` | Logo wordmark; also good for dark backgrounds |
| Background | Off-White | **`#F8F7F5`** | Default canvas: warm, never pure grey |
| Surface | White | `#FFFFFF` | Cards and panels on the off-white |
| Muted | Stone | `#ECEBE9` | Secondary panels, dividers, placeholders |
| Text | Ink | **`#171717`** | Headlines and body |
| Secondary text | Grey | `#777777` | Sub-lines, captions, labels |
| Body text (long) | Graphite | `#3D3D3D` | Paragraph copy |
| Tint | Ice Blue | `#EAF0FF` | Soft blue highlight backgrounds |
| Blue on dark | Sky | `#8FB0FF` | Accent text on navy backgrounds |

**Allowed combinations**
- Ink text on Off-White, with **one or two key words in MOSAG Blue** ← the signature look
- White text on MOSAG Blue
- White text on Navy `#021A2F`, accents in Sky `#8FB0FF`
- White text over a photo with a **30 % black overlay** (`rgba(8,10,14,.3)`) plus a soft text shadow

**Never:** gradients (other than a subtle photo overlay), neon, rainbow palettes, green "eco" clichés, yellow/red warning colours, pure `#000` backgrounds, more than one accent colour.

---

## 4. Typography

| Use | Typeface | Weight | Style |
|---|---|---|---|
| Headlines | **Inter** (variable) | 700–800 | Very tight tracking (**−4 % to −4.5 %**), line-height 1.02–1.1 |
| Sub-headlines / leads | Inter | 500–600 | Normal tracking, line-height 1.35–1.55 |
| Body / small text | Inter | 400–500 | line-height 1.6 |
| Eyebrow / label | Inter | 500 | Either UPPERCASE with wide tracking (+16 %) at small size, or normal case in grey |
| Big numbers (01, 02, 03) | Inter | 600 | Outlined in blue (1.5 px stroke, transparent fill) or solid blue |
| Fallbacks | Helvetica Neue, Arial, system sans | | |

**Signature headline treatment:** a big, heavy, tightly tracked Inter headline in Ink, where **one key phrase is set in MOSAG Blue** (same font, not italic). It often ends in a **blue full stop**.
- Example: "Professionelle Gebäudereinigung in **Darmstadt**." with "Darmstadt" in blue
- Example: "Unterhaltsreinigung**.**" with only the final dot in blue

**Never:** script fonts, rounded "friendly" fonts, condensed fonts, all-caps headlines (except tiny labels), more than two weights in one graphic, text centred and left-aligned at once.

---

## 5. Shape, layout & graphic language

- **Generous whitespace.** Fill at most ~40 % of the canvas. Calm beats busy.
- **Big rounded corners.** Cards and photo frames: radius ≈ **30 px at 1200 px width** (about 2.5 % of the width). Buttons/pills: 20 px. Small photos: 14 px.
- **Flat surfaces, no heavy shadows.** At most one very soft shadow (`0 30px 80px rgba(8,20,60,.18)`) on a white card over blue.
- **Thin rules:** 1 px lines at 12 % black, used as dividers or a header line.
- **Pill buttons / CTAs:** solid MOSAG Blue with white text (or white with blue text on blue), font weight 600, often with a "↗" arrow.
- **Alignment:** left-aligned editorial layouts, or strictly centred statement layouts. Pick one per graphic.
- **Allowed decorative motifs:** the five-bar silhouette (as a large, cropped, low-contrast shape, e.g. white at 10 % on blue), a large outlined number, a thin blue underline under one word.
- **Not allowed:** sparkles/bubbles/"cleaning shine" effects, cartoon mascots, stock icons of spray bottles, clip-art, 3D renders, emojis, badges like "Nr. 1!", diagonal stripes, busy patterns.

---

## 6. Approved layout templates

### A · Light statement (default)
Off-White `#F8F7F5` background. Small grey eyebrow at the top left ("Gebäudeservice · Darmstadt"). Large Ink headline (2–3 lines) with one phrase in blue. Logo bottom-left or top-left. Optional rounded photo card on the right half.

### B · Blue panel
Full MOSAG Blue `#2864FF` background, white headline, white logo version. Optional: a huge cropped five-bar silhouette in white at 8–12 % opacity bleeding off one edge. Good for announcements and CTAs ("Jetzt unverbindlich anfragen").

### C · Darmstadt photo
Deep-blue sky photo with the Hochzeitsturm (or another clean, sunny architectural shot) at full bleed, 30 % dark overlay, white headline bottom-left, generous sky as negative space. This is the website's hero look.

### D · Team photo + card
Photo of the team at work (see §7) at full bleed or in a large rounded frame, with a white rounded card holding the headline and logo.

---

## 7. Photography & imagery style

**Subjects:** a small, diverse team in **navy uniforms (polo shirts / work jackets) with a small white MOSAG chest logo**, wearing **blue nitrile gloves** and using blue microfibre cloths, blue mop heads and navy cleaning carts. Settings: bright modern offices, glass façades, receptions, stairwells, medical practices, building entrances in winter.

**Look:** bright natural daylight, clean and realistic, slightly cool white balance, polished stone and glass, some green plants. People are focused and working, not posing at the camera. Calm, competent, unhurried. The blue in the photos (gloves, cloths, mop heads, sky) echoes the brand blue.

**Darmstadt identity shots:** the Hochzeitsturm against a deep, cloudless blue sky, tower placed on the right third, large empty sky on the left for text.

**Avoid:** dirty "before" shots, grim or dark scenes, cheesy thumbs-up poses, perfect stock-model smiles at the camera, cartoon or 3D illustration, cleaning-product brand logos, any text or logos rendered inside the image.

---

## 8. Copy & tone (German)

- Formal **"Sie"**. Short, confident, concrete sentences. No exclamation-mark spam, no superlative clichés.
- Recurring themes: *zuverlässig*, *persönlich*, *inhabergeführt*, *aus Darmstadt*, *Rhein-Main-Gebiet*, *ein fester Ansprechpartner*, *nicht hinterherlaufen müssen*.

**Approved lines you can use:**
- Professionelle Gebäudereinigung in Darmstadt und Umgebung
- Suchen Sie einen Gebäudeservice, dem Sie nicht hinterherlaufen müssen?
- Saubere Arbeitswelten, die im Alltag überzeugen. *(Unterhaltsreinigung)*
- Bezugsfertig nach Neubau, Umbau oder Renovierung. *(Baureinigung)*
- Saubere Praxisräume, auf die sich Patienten verlassen. *(Praxisreinigung)*
- Ein gepflegter erster Eindruck für jede Immobilie. *(Treppenhausreinigung)*
- Klare Sicht und ein überzeugender Außenauftritt. *(Fensterreinigung)*
- Gut vorbereitet auf die kalte Jahreszeit. *(Winterdienst)*
- Verlässliche Betreuung rund um Ihre Immobilie. *(Hausmeisterservice)*
- Besondere Aufgaben brauchen passende Lösungen. *(Sonderreinigung)*
- CTA: **Jetzt unverbindlich anfragen ↗**

**Contact details (only when asked for):** mosag-gebaeudeservice.de · +49 172 3103033 · Moltkestraße 10, 64295 Darmstadt

---

## 9. Format specs

| Asset | Size (px) | Safe zone / notes |
|---|---|---|
| **Open Graph / link preview** (website, WhatsApp, LinkedIn, Facebook) | **1200 × 630** | Keep text and logo within the central 1080 × 520. Headline ≤ 8 words, readable at thumbnail size |
| LinkedIn company cover | 1584 × 396 | On desktop the logo overlaps the lower-left corner: keep the left 25 % of the bottom half empty |
| Facebook page cover | 1640 × 624 (displays ~820 × 312) | Mobile crops the sides: keep content in the central 1100 px |
| X / Twitter header | 1500 × 500 | Profile picture covers bottom-left: keep it empty |
| Google Business cover | 1080 × 608 | Keep it simple, photo-led (template C or D) |
| Instagram / LinkedIn post | 1080 × 1080 or 1080 × 1350 | 64 px margin minimum |
| Instagram story | 1080 × 1920 | Keep the top 250 px and bottom 300 px free of text |
| YouTube banner | 2560 × 1440 | All content within the central 1546 × 423 |

### Profile pictures / avatars
- Canvas **1080 × 1080** (export also 400 × 400). Platforms crop it to a **circle**, so everything has to fit inside the inscribed circle with **~12 % padding**.
- **Primary avatar:** solid MOSAG Blue `#2864FF` background, the **white five-bar mark** centred and filling ~50 % of the width. No wordmark (too small to read).
- **Alternative (light):** Off-White `#F8F7F5` background with the colour mark (bars in `#2864FF` or `#0157A3`).
- **Alternative (full logo):** white background, full colour logo (mark + MOSAG) at ~70 % width. Only where the avatar shows large.
- Never use photos, gradients, outlines, rings or slogans in the avatar.

---

## 10. Checklist before delivering a graphic

1. Does it look calm and spacious, like the website? (Off-white or blue, lots of air)
2. Is MOSAG Blue `#2864FF` the only accent colour?
3. Is the headline Inter, bold, tightly tracked, with at most one blue phrase?
4. Big rounded corners, flat surfaces, no clip-art or sparkles?
5. Logo untouched, with clear space, or space left empty for the real file?
6. German copy in the "Sie" form, short, no exaggeration?
7. Everything important inside the platform's safe zone / avatar circle?

---

## 11. Ready-to-use prompt snippets for image generators

Add these to image-model prompts. Always tell the model **not to render text or logos**; add those afterwards in a design tool.

**Style tail (append to any prompt):**
> clean modern commercial cleaning brand aesthetic, bright natural daylight, warm off-white #F8F7F5 and electric blue #2864FF colour accents, navy uniforms, minimal composition with generous negative space, realistic photography, calm and professional, no text, no logos, no watermarks

**Team photo:**
> a small diverse team of professional cleaners in navy blue polo shirts and navy work trousers with blue nitrile gloves, cleaning a bright modern office reception with polished stone floor and glass walls, one person wiping a counter with a blue microfibre cloth, one mopping with a blue mop, navy cleaning cart, green plants, natural daylight, realistic, candid, people focused on work, [style tail]

**Darmstadt hero:**
> the Hochzeitsturm wedding tower in Darmstadt, dark red brick tower with five rounded finger-like arches at the top, against a deep cloudless cobalt blue sky, tower placed on the right third, large empty sky on the left for text, sharp sunny daylight, architectural photography, no text

**Abstract banner background:**
> flat minimal background in electric blue #2864FF with a very large, subtle, cropped silhouette of five vertical bars with rounded tops (the tallest in the middle) in slightly lighter blue, bleeding off the right edge, lots of empty space on the left, vector-flat, no gradients, no text

**Negative prompt:**
> text, letters, logo, watermark, cartoon, 3D render, sparkles, bubbles, lens flare, dirty, dark, grunge, neon, gradient, stock-photo smile at camera, thumbs up, cluttered
