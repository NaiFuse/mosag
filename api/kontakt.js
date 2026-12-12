// Vercel Serverless Function: nimmt das Anfrageformular (src/components/ContactForm.astro) entgegen
// und schickt es per SMTP als E-Mail an MOSAG. Kein Drittanbieter-Formulardienst.
//
// Umgebungsvariablen (Vercel → Project → Settings → Environment Variables):
//   SMTP_HOST, SMTP_PORT (587 = STARTTLS, 465 = SSL), SMTP_USER, SMTP_PASS
//   MAIL_TO    Empfänger der Anfragen
//   MAIL_FROM  Absender (optional, Standard: SMTP_USER; muss beim Mailanbieter erlaubt sein)
//
// Mit JavaScript schickt das Formular "Accept: application/json" und bekommt JSON zurück.
// Ohne JavaScript wird nach dem Versand auf /danke/ weitergeleitet.
import nodemailer from 'nodemailer';

const LIMITS = { name: 120, unternehmen: 160, email: 180, telefon: 40, standort: 160, flaeche: 40, nachricht: 4000, quelle: 300 };
const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;

const one = (v) => (Array.isArray(v) ? v[0] : v ?? '').toString().trim();
const many = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((x) => x.toString().trim()).filter(Boolean);
// Steuerzeichen außer Zeilenumbruch/Tab entfernen
const clean = (s, max) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, max);
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ');

function parseBody(req) {
  const b = req.body;
  if (b && typeof b === 'object') return b;
  if (typeof b === 'string') {
    const out = {};
    for (const [k, v] of new URLSearchParams(b)) out[k] = k in out ? [].concat(out[k], v) : v;
    return out;
  }
  return {};
}

export default async function handler(req, res) {
  const wantsJson = (req.headers.accept || '').includes('application/json');
  const reply = (status, ok, message) => {
    if (wantsJson) return res.status(status).json({ ok, message });
    if (ok) return res.redirect(303, '/danke/');
    return res.status(status).setHeader('Content-Type', 'text/plain; charset=utf-8').send(message);
  };

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, false, 'Nur POST erlaubt.');
  }

  const f = parseBody(req);

  // Honeypot: Bots füllen das versteckte Feld aus. So tun, als hätte es geklappt.
  if (one(f['bot-field'])) return reply(200, true, 'ok');

  const data = {
    name: oneLine(clean(one(f.name), LIMITS.name)),
    unternehmen: oneLine(clean(one(f.unternehmen), LIMITS.unternehmen)),
    email: oneLine(clean(one(f.email), LIMITS.email)),
    telefon: oneLine(clean(one(f.telefon), LIMITS.telefon)),
    standort: oneLine(clean(one(f.standort), LIMITS.standort)),
    flaeche: oneLine(clean(one(f.flaeche), LIMITS.flaeche)),
    leistungen: many(f.leistungen).slice(0, 30).map((s) => oneLine(clean(s, 80))),
    nachricht: clean(one(f.nachricht), LIMITS.nachricht),
    quelle: oneLine(clean(one(f.quelle), LIMITS.quelle)),
    datenschutz: one(f['datenschutz-bestaetigt']) === 'ja',
  };

  if (!data.name || !data.email || !data.standort || !data.nachricht || !data.datenschutz || !EMAIL_RE.test(data.email)) {
    return reply(400, false, 'Bitte füllen Sie alle Pflichtfelder korrekt aus.');
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error('kontakt: SMTP-Umgebungsvariablen fehlen');
    return reply(500, false, 'Die Anfrage konnte nicht gesendet werden.');
  }

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const text = [
    `Neue Anfrage über mosag-gebaeudeservice.de`,
    ``,
    `Name:         ${data.name}`,
    `Unternehmen:  ${data.unternehmen || '–'}`,
    `E-Mail:       ${data.email}`,
    `Telefon:      ${data.telefon || '–'}`,
    `Standort:     ${data.standort}`,
    `Fläche (m²):  ${data.flaeche || '–'}`,
    `Leistungen:   ${data.leistungen.join(', ') || '–'}`,
    ``,
    `Was soll gereinigt werden?`,
    data.nachricht,
    ``,
    `Herkunftsseite: ${data.quelle || '–'}`,
    `Datenschutzhinweise zur Kenntnis genommen: ja`,
  ].join('\n');

  try {
    await transporter.sendMail({
      from: { name: 'MOSAG Website', address: MAIL_FROM || SMTP_USER },
      to: MAIL_TO,
      replyTo: { name: data.name, address: data.email },
      subject: `Neue Anfrage: ${data.name}${data.standort ? ' – ' + data.standort : ''}`,
      text,
    });
  } catch (err) {
    console.error('kontakt: Versand fehlgeschlagen', err && err.code);
    return reply(502, false, 'Die Anfrage konnte nicht gesendet werden.');
  }

  return reply(200, true, 'ok');
}
