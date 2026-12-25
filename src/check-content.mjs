// Comprueba los textos de src/content: node src/check-content.mjs [idioma…]
import fs from "node:fs";
import path from "node:path";
import { contentDir, readContent, newPosts, experiences, photoKeys, render } from "./articles.js";
import { AX } from "./articles-text.js";
const BANNED = new RegExp(["di", "hya"].join(""), "i"); // nombre que no debe aparecer
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(AX);
const cjk = s => (s.match(/[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]/g) || []).length;
const width = s => [...s].length + cjk(s); // en chino cada carácter ocupa dos
const PRICE = /[€$£]|\b(EUR|USD|MAD|GBP|DH|DHS)\b|dirham|dírham|дирхам|迪拉姆|\d\s*(euros?|dollars?|dólares|евро|долларов|欧元|美元)/i;
const count = (s, re) => (s.match(re) || []).length;
let bad = 0;
const all = [...newPosts, ...experiences].map(p => p.slug);
for (const l of langs) {
  const slugs = new Set();
  for (const k of all) {
    const err = [];
    try {
      const d = readContent(l, k), e = l === "en" ? null : readContent("en", k);
      const raw = fs.readFileSync(path.join(contentDir, l, `${k}.md`), "utf8");
      if (BANNED.test(raw)) err.push("aparece el nombre prohibido");
      const pr = raw.match(PRICE); if (pr) err.push(`precio o moneda: "${pr[0]}"`);
      const tw = width(d.metaTitle), dw = width(d.desc);
      if (tw < 50 || tw > 60) err.push(`metaTitle ${tw} (50–60)`);
      if (dw < 140 || dw > 160) err.push(`desc ${dw} (140–160)`);
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug)) err.push(`slug "${d.slug}"`);
      if (slugs.has(d.slug)) err.push("slug repetido"); slugs.add(d.slug);
      const words = cjk(d.md) > 500 ? Math.round(cjk(d.md) / 1.7) : d.md.split(/\s+/).length;
      if (words < (l !== "en" ? 1250 : experiences.some(x => x.slug === k) ? 1300 : 1480)) err.push(`corto: ${words} palabras`);
      const refs = [...raw.matchAll(/\]\((\{[^}]+\})\)/g)].map(m => m[1]);
      if (refs.length < 5) err.push(`${refs.length} enlaces internos`);
      const imgs = [...raw.matchAll(/!\[([^\]]+)\]\(([\w-]+)\)/g)];
      for (const m of imgs) if (!photoKeys.includes(m[2])) err.push(`foto ${m[2]}`);
      if (imgs.length < 2) err.push("menos de 2 fotos");
      if (!/^\{\{cta\}\}$/m.test(raw)) err.push("sin {{cta}}");
      const r = render(d.md, { lang: l, cta: "" });
      if (r.faq.length < 5 || r.faq.length > 8) err.push(`FAQ ${r.faq.length}`);
      if (new Set(r.toc.map(x => x[0])).size !== r.toc.length) err.push("anclas repetidas");
      if (/\*\*/.test((r.body + r.faqHtml))) err.push("negrita sin cerrar");
      if (e) {
        const er = [...e.md.matchAll(/\]\((\{[^}]+\})\)/g)].map(m => m[1]).sort().join(), tr = [...d.md.matchAll(/\]\((\{[^}]+\})\)/g)].map(m => m[1]).sort().join();
        if (er !== tr) err.push("los enlaces no coinciden con el inglés");
        for (const [n, re] of [["##", /^## /gm], ["###", /^### /gm], ["tablas", /^\|/gm], ["fotos", /^!\[/gm]]) if (count(e.md, re) !== count(d.md, re)) err.push(`${n}: ${count(d.md, re)} en vez de ${count(e.md, re)}`);
      }
      if (experiences.some(x => x.slug === k)) for (const f of ["nav", "short", "duration"]) if (!d[f]) err.push(`falta ${f}`);
    } catch (x) { err.push(x.message); }
    if (err.length) { bad++; console.log(`✗ ${l}/${k}: ${err.join("; ")}`); }
  }
}
console.log(bad ? `${bad} textos con errores` : `OK: ${langs.length * all.length} textos correctos`);
process.exitCode = bad ? 1 : 0;
