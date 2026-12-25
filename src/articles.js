// Artículos largos y páginas de experiencias escritos en Markdown: src/content/<idioma>/<clave>.md
// Cabecera (---): slug, title (H1), metaTitle (50–60), desc (140–160), intro y, en experiencias, nav, short y duration.
// Cuerpo: ## / ### títulos, listas, tablas, ![alt](foto) y enlaces [texto]({post:clave}) {act:} {exp:} {exps} {camp} {contact}…
// {{cta}} = bloque de reserva; {{faq}} antes del último ## = preguntas (### pregunta + respuesta).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AX } from "./articles-text.js";

export const contentDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "content");
const D = "2026-12-25";

// clave, foto principal y artículos relacionados (el primero de la lista sale primero en el blog)
export const newPosts = [
  { slug: "christmas-new-year-sahara-desert-merzouga", photo: "tent-suite-4", rel: ["merzouga-in-winter", "how-many-days-in-merzouga", "merzouga-luxury-desert-camp-cost"] },
  { slug: "dakar-rally-2027-merzouga", photo: "4x4", rel: ["merzouga-in-winter", "quad-buggy-agafay-vs-merzouga", "errachidia-airport-to-merzouga"] },
  { slug: "marrakech-to-merzouga-desert-tour", photo: "transfer", rel: ["zagora-or-merzouga", "how-many-days-in-merzouga", "fes-to-merzouga-desert-tour"] },
  { slug: "fes-to-merzouga-desert-tour", photo: "4x4-2", rel: ["marrakech-to-merzouga-desert-tour", "how-many-days-in-merzouga", "how-to-get-to-merzouga"] },
  { slug: "how-many-days-in-merzouga", photo: "tent-luxury", rel: ["merzouga-camel-trek-sunset-sunrise", "rissani-khamlia-nomads-around-merzouga", "marrakech-to-merzouga-desert-tour"] },
  { slug: "merzouga-luxury-desert-camp-cost", photo: "tent-suite", rel: ["how-to-choose-luxury-desert-camp-merzouga", "how-many-days-in-merzouga", "glamping-in-morocco"] },
  { slug: "merzouga-camel-trek-sunset-sunrise", photo: "4x4-4", rel: ["how-many-days-in-merzouga", "stargazing-sahara-desert-morocco-milky-way", "merzouga-in-summer"] },
  { slug: "stargazing-sahara-desert-morocco-milky-way", photo: "4x4-2", rel: ["merzouga-in-summer", "merzouga-camel-trek-sunset-sunrise", "honeymoon-morocco-desert"] },
  { slug: "glamping-in-morocco", photo: "tent-suite-3", rel: ["zagora-or-merzouga", "how-to-choose-luxury-desert-camp-merzouga", "agafay-desert-dinner-marrakech"] },
  { slug: "honeymoon-morocco-desert", photo: "tent-suite-5", rel: ["stargazing-sahara-desert-morocco-milky-way", "glamping-in-morocco", "how-many-days-in-merzouga"] },
  { slug: "rissani-khamlia-nomads-around-merzouga", photo: "4x4-3", rel: ["things-to-do-in-merzouga", "how-many-days-in-merzouga", "merzouga-camel-trek-sunset-sunrise"] },
  { slug: "merzouga-in-summer", photo: "tent-bed-ac", rel: ["best-time-to-visit-merzouga", "stargazing-sahara-desert-morocco-milky-way", "how-to-choose-luxury-desert-camp-merzouga"] },
  { slug: "agafay-desert-dinner-marrakech", photo: "restaurant", rel: ["quad-buggy-agafay-vs-merzouga", "glamping-in-morocco", "marrakech-to-merzouga-desert-tour"] },
  { slug: "quad-buggy-agafay-vs-merzouga", photo: "4x4-3", rel: ["quad-vs-buggy-vs-4x4-merzouga", "agafay-desert-dinner-marrakech", "dakar-rally-2027-merzouga"] },
  { slug: "zagora-or-merzouga", photo: "4x4-4", rel: ["marrakech-to-merzouga-desert-tour", "erg-chebbi-vs-erg-chigaga", "glamping-in-morocco"] },
].map(p => ({ ...p, date: D, long: true }));

export const experiences = [
  { slug: "agafay", place: "Agafay, Marrakech, Morocco", photo: "restaurant-3", rel: ["agafay-desert-dinner-marrakech", "quad-buggy-agafay-vs-merzouga", "glamping-in-morocco"] },
  { slug: "zagora", place: "Zagora, Morocco", photo: "transfer", rel: ["zagora-or-merzouga", "marrakech-to-merzouga-desert-tour", "glamping-in-morocco"] },
  { slug: "erg-chigaga", place: "Erg Chigaga, M'Hamid El Ghizlane, Morocco", photo: "4x4", rel: ["erg-chebbi-vs-erg-chigaga", "stargazing-sahara-desert-morocco-milky-way", "glamping-in-morocco"] },
];

// enlaces desde los artículos y actividades que ya existían hacia los nuevos (e: = página de experiencia)
export const relOld = {
  "errachidia-airport-to-merzouga": ["how-many-days-in-merzouga", "christmas-new-year-sahara-desert-merzouga", "dakar-rally-2027-merzouga", "merzouga-luxury-desert-camp-cost"],
  "things-to-do-in-merzouga": ["merzouga-camel-trek-sunset-sunrise", "rissani-khamlia-nomads-around-merzouga", "how-many-days-in-merzouga", "stargazing-sahara-desert-morocco-milky-way"],
  "merzouga-in-winter": ["christmas-new-year-sahara-desert-merzouga", "dakar-rally-2027-merzouga", "stargazing-sahara-desert-morocco-milky-way", "how-many-days-in-merzouga"],
  "erg-chebbi-vs-erg-chigaga": ["e:erg-chigaga", "e:zagora", "zagora-or-merzouga", "glamping-in-morocco"],
  "how-to-choose-luxury-desert-camp-merzouga": ["merzouga-luxury-desert-camp-cost", "glamping-in-morocco", "honeymoon-morocco-desert", "merzouga-in-summer"],
  "best-time-to-visit-merzouga": ["merzouga-in-summer", "christmas-new-year-sahara-desert-merzouga", "how-many-days-in-merzouga", "stargazing-sahara-desert-morocco-milky-way"],
  "how-to-get-to-merzouga": ["marrakech-to-merzouga-desert-tour", "fes-to-merzouga-desert-tour", "zagora-or-merzouga", "e:agafay"],
  "quad-vs-buggy-vs-4x4-merzouga": ["quad-buggy-agafay-vs-merzouga", "e:agafay", "dakar-rally-2027-merzouga", "how-many-days-in-merzouga"],
  "what-to-pack-sahara-desert-camp": ["merzouga-in-summer", "christmas-new-year-sahara-desert-merzouga", "merzouga-camel-trek-sunset-sunrise", "e:erg-chigaga"],
};
export const relAct = {
  "quad-atv-merzouga": ["quad-buggy-agafay-vs-merzouga", "how-many-days-in-merzouga"], "buggy-merzouga": ["quad-buggy-agafay-vs-merzouga", "honeymoon-morocco-desert"],
  "4x4-desert-tour-merzouga": ["how-many-days-in-merzouga", "rissani-khamlia-nomads-around-merzouga"], "enduro-motorbike-merzouga": ["dakar-rally-2027-merzouga", "quad-vs-buggy-vs-4x4-merzouga"],
  "camel-trek-sunset-merzouga": ["merzouga-camel-trek-sunset-sunrise", "how-many-days-in-merzouga"], "sandboarding-merzouga": ["things-to-do-in-merzouga", "how-many-days-in-merzouga"],
  "stargazing-sahara": ["stargazing-sahara-desert-morocco-milky-way", "merzouga-in-summer"], "private-dinner-dunes": ["honeymoon-morocco-desert", "christmas-new-year-sahara-desert-merzouga"],
  "gnawa-music-khamlia": ["rissani-khamlia-nomads-around-merzouga", "things-to-do-in-merzouga"], "nomad-family-visit": ["rissani-khamlia-nomads-around-merzouga", "how-many-days-in-merzouga"],
  "fossils-minerals-tour": ["rissani-khamlia-nomads-around-merzouga", "things-to-do-in-merzouga"], "sand-bath-merzouga": ["merzouga-in-summer", "best-time-to-visit-merzouga"],
  "rissani-market-tour": ["rissani-khamlia-nomads-around-merzouga", "how-many-days-in-merzouga"], "sunrise-photography-tour": ["merzouga-camel-trek-sunset-sunrise", "stargazing-sahara-desert-morocco-milky-way"],
};

// ---------- fotos reales en WebP, con nombre de archivo por idioma ----------
const kind = k => k.startsWith("4x4") ? "dunes" : k === "transfer" ? "transfer" : k.startsWith("restaurant") ? "restaurant" : k === "bath-shower" ? "shower"
  : k.startsWith("bath") || k === "tent-bathroom-view" ? "bathroom" : k.endsWith("-ac") ? "ac" : k.startsWith("tent-suite") ? "suite" : k.startsWith("tent-family") ? "family" : "tent";
const webpDir = path.join(path.dirname(contentDir), "..", "images", "webp");
export const photoKeys = fs.readdirSync(webpDir).filter(f => f.endsWith(".webp") && !f.endsWith("-sm.webp")).map(f => f.slice(0, -5)).sort();
const ordinal = k => photoKeys.filter(x => kind(x) === kind(k)).indexOf(k) + 1;
export const photoFile = (lang, k) => { if (!photoKeys.includes(k)) throw new Error(`Foto no encontrada: ${k}`); return `/images/${lang}/${AX[lang].names[kind(k)]}-${ordinal(k)}`; };
const webpSize = k => { // ancho y alto (VP8 / VP8X)
  const b = fs.readFileSync(path.join(webpDir, `${k}.webp`)), t = b.toString("ascii", 12, 16);
  if (t === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  throw new Error(`WebP no reconocido: ${k}`);
};
const sizes = Object.fromEntries(photoKeys.map(k => [k, webpSize(k)]));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function photo(lang, k, alt, { eager = false, sizes: sz = "(max-width:900px) 92vw, 760px" } = {}) {
  const f = photoFile(lang, k), [w, h] = sizes[k], sm = w > h ? 800 : 640;
  return `<img src="${f}.webp" srcset="${f}-sm.webp ${sm}w, ${f}.webp ${w}w" sizes="${sz}" width="${w}" height="${h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
export function writePhotos(out, langs) {
  for (const l of langs) {
    fs.mkdirSync(path.join(out, "images", l), { recursive: true });
    for (const k of photoKeys) for (const s of ["", "-sm"]) fs.copyFileSync(path.join(webpDir, `${k}${s}.webp`), path.join(out, `${photoFile(l, k)}${s}.webp`));
  }
}

// ---------- Markdown ----------
export function readContent(lang, key) {
  const file = path.join(contentDir, lang, `${key}.md`);
  if (!fs.existsSync(file)) throw new Error(`Falta src/content/${lang}/${key}.md`);
  const m = fs.readFileSync(file, "utf8").replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`Cabecera incorrecta en ${lang}/${key}.md`);
  const d = { md: m[2].trim() };
  for (const line of m[1].split("\n")) { const i = line.indexOf(":"); if (i > 0) d[line.slice(0, i).trim()] = line.slice(i + 1).trim(); }
  for (const k of ["slug", "title", "metaTitle", "desc", "intro"]) if (!d[k]) throw new Error(`Falta "${k}" en ${lang}/${key}.md`);
  return d;
}
const inline = s => s.replace(/&(?!\w+;)/g, "&amp;").replace(/</g, "&lt;")
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/g, "<em>$1</em>");
const plain = s => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
const headId = s => plain(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

export function render(md, { lang, cta }) {
  const toc = [], faq = [];
  const [main, faqMd = ""] = md.split(/^\{\{faq\}\}\s*$/m);
  const block = (src) => {
    const lines = src.split("\n"), out = [];
    for (let i = 0; i < lines.length;) {
      const l = lines[i]; let m;
      const take = re => { const r = []; while (i < lines.length && re.test(lines[i])) r.push(lines[i++]); return r; };
      if (!l.trim()) i++;
      else if ((m = l.match(/^(##|###) (.+)$/))) { const h = inline(m[2]), id = headId(h); if (m[1] === "##") toc.push([id, h]); out.push(`<h${m[1].length} id="${id}">${h}</h${m[1].length}>`); i++; }
      else if (l.trim() === "{{cta}}") { out.push(cta); i++; }
      else if ((m = l.match(/^!\[([^\]]+)\]\(([\w-]+)\)$/))) { out.push(`<figure>${photo(lang, m[2], m[1])}<figcaption>${esc(m[1])}</figcaption></figure>`); i++; }
      else if (/^- /.test(l)) out.push(`<ul>${take(/^- /).map(x => `<li>${inline(x.slice(2))}</li>`).join("")}</ul>`);
      else if (/^\d+\. /.test(l)) out.push(`<ol>${take(/^\d+\. /).map(x => `<li>${inline(x.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`);
      else if (/^\|/.test(l)) {
        const rows = take(/^\|/).map(x => x.trim().replace(/^\||\|$/g, "").split("|").map(c => inline(c.trim())));
        out.push(`<div class="table-wrap"><table><thead><tr>${rows[0].map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${rows.slice(2).map(r => `<tr>${r.map((c, j) => j ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      } else { const p = [l]; i++; while (i < lines.length && lines[i].trim() && !/^(#|- |\d+\. |\||!\[|\{\{)/.test(lines[i])) p.push(lines[i++]); out.push(`<p>${inline(p.join(" "))}</p>`); }
    }
    return out.join("\n");
  };
  const body = block(main);
  let faqHtml = "";
  if (faqMd) {
    const [head, ...qs] = faqMd.trim().split(/^### /m);
    const h = inline(head.replace(/^## /, "").trim()), id = headId(h);
    toc.push([id, h]);
    for (const x of qs) { const [q, ...a] = x.split("\n"); faq.push([inline(q.trim()), inline(a.join(" ").trim())]); }
    faqHtml = `<h2 id="${id}">${h}</h2>\n${faq.map(([q, a]) => `<details class="faq"><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join("\n")}`;
  }
  return { body, faqHtml, toc, faq: faq.map(([q, a]) => [plain(q), plain(a)]) };
}
