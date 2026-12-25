// Comprueba la web compilada (después de node src/build.js): node src/check-site.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { newPosts, experiences } from "./articles.js";
import { AX } from "./articles-text.js";
const BANNED = new RegExp(["di", "hya"].join(""), "i"); // nombre que no debe aparecer
const site = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), "site");
const D = "https://moroccoluxurytents.com", files = [], errs = new Set();
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? walk(path.join(d, f.name)) : files.push(path.join(d, f.name)); })(site);
const html = files.filter(f => f.endsWith("index.html"));
const url = f => "/" + path.relative(site, path.dirname(f)).split(path.sep).join("/").replace(/^\.?$/, "") + (path.dirname(f) === site ? "" : "/");
const pages = new Map(html.map(f => [url(f), fs.readFileSync(f, "utf8")]));
const exists = u => pages.has(u) || (u !== "/" && !u.endsWith("/") && fs.existsSync(path.join(site, u)));
const src = path.join(path.dirname(fileURLToPath(import.meta.url)), "content");
const nuevos = new Set();
for (const l of Object.keys(AX)) nuevos.add(AX[l].exps);
const sm = fs.readFileSync(path.join(site, "sitemap.xml"), "utf8");
const canon = new Map([...pages].map(([u, h]) => [u, [...h.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], m[2].replace(D, "")])]));
for (const f of files) if (BANNED.test(f) || (/\.(html|xml|txt|js|css|json)$/.test(f) && BANNED.test(fs.readFileSync(f, "utf8")))) errs.add(`nombre prohibido en ${f}`);
for (const l of Object.keys(AX)) for (const p of [...newPosts, ...experiences]) {
  const slug = fs.readFileSync(path.join(src, l, `${p.slug}.md`), "utf8").match(/^slug: (.+)$/m)[1].trim();
  const u = [...pages.keys()].find(x => x.startsWith(l === "en" ? "/" : `/${l}/`) && x.endsWith(`/${slug}/`) && (p.long ? /\/blog\//.test(x) : x.startsWith(AX[l].exps)));
  if (!u) errs.add(`no existe la página ${l}/${p.slug}`); else nuevos.add(u);
}
const titles = new Map();
for (const [u, h] of pages) {
  const ids = new Set([...h.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
  for (const m of h.matchAll(/ (?:href|src|srcset)="([^"]+)"/g)) for (let x of (m[0].includes("srcset") ? m[1].split(",").map(y => y.trim().split(" ")[0]) : [m[1]])) {
    if (/\{(post|act|exp|camp|contact)/.test(x)) errs.add(`${u}: enlace sin resolver ${x}`);
    if (x.startsWith(D)) x = x.slice(D.length); if (!/^[/#]/.test(x)) continue;
    const [p, a] = x.split("#"), q = p.split("?")[0];
    if (q && !exists(q)) errs.add(`${u}: enlace roto ${x}`);
    if (!q && a && !ids.has(decodeURIComponent(a))) errs.add(`${u}: ancla rota #${a}`);
  }
  for (const [tag] of h.matchAll(/<img [^>]*src="https?:[^>]*>/g)) { const f = tag.match(/this\.src='([^']+)'/)?.[1]; if (!f || !exists(f)) errs.add(`${u}: foto externa sin foto propia de reserva`); }
  for (const [hl, to] of canon.get(u)) if (hl !== "x-default" && !(canon.get(to) || []).some(([, b]) => b === u)) errs.add(`${u}: hreflang ${hl} sin retorno`);
  if (!sm.includes(`<loc>${D}${u}</loc>`)) errs.add(`${u}: falta en sitemap`);
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) try { JSON.parse(m[1]); } catch { errs.add(`${u}: schema no válido`); }
  if (!nuevos.has(u)) continue;
  const t = h.match(/<title>(.*?)<\/title>/)[1]; if (titles.has(t)) errs.add(`${u}: título repetido con ${titles.get(t)}`); titles.set(t, u);
  const main = h.match(/<main>([\s\S]*)<\/main>/)[1].replace(/<[^>]+>/g, " ");
  const pr = main.match(/[€$£]|\b(EUR|USD|MAD|GBP)\b|dirham|дирхам/i); if (pr) errs.add(`${u}: precio "${pr[0]}"`);
  for (const s of ["og:title", "og:description", "og:image", "twitter:title", "twitter:image", '"BreadcrumbList"']) if (!h.includes(s)) errs.add(`${u}: falta ${s}`);
  if (canon.get(u).length !== 11) errs.add(`${u}: ${canon.get(u).length} hreflang`);
  if ((h.match(/<h1/g) || []).length !== 1) errs.add(`${u}: H1`);
  if (![...Object.values(AX)].some(a => a.exps === u)) for (const s of ['"FAQPage"', 'class="toc"', "datePublished"]) if (!h.includes(s)) errs.add(`${u}: falta ${s}`);
}
[...errs].slice(0, 60).forEach(e => console.log("✗", e));
console.log(errs.size ? `${errs.size} errores` : `OK: ${pages.size} páginas (${nuevos.size} nuevas) sin errores`);
process.exitCode = errs.size ? 1 : 0;
