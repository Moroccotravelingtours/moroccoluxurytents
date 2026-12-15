// Aviso IndexNow (Yandex y Bing) al publicar en Netlify.
// 1) Antes de compilar descarga /indexnow.json de la web publicada (huellas de la versión anterior).
// 2) Cuando el deploy de producción termina bien, envía solo las URLs nuevas o cambiadas.
// La clave está en src/data.js (config.indexNowKey) y el archivo /<clave>.txt lo crea src/build.js.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const PREV = path.join(os.tmpdir(), "indexnow-prev.json");
const ENDPOINTS = ["https://yandex.com/indexnow", "https://www.bing.com/indexnow"];
const isProd = () => process.env.CONTEXT === "production";

export const onPreBuild = async () => {
  if (!isProd()) return;
  const site = process.env.URL || "https://moroccoluxurytents.com";
  try {
    const res = await fetch(`${site}/indexnow.json`, { headers: { "cache-control": "no-cache" } });
    if (res.ok) fs.writeFileSync(PREV, await res.text());
  } catch (e) { console.log("IndexNow: no se pudo leer la versión anterior:", e.message); }
};

export const onSuccess = async ({ constants }) => {
  if (!isProd()) return console.log("IndexNow: no es producción, no se avisa.");
  const file = path.join(constants.PUBLISH_DIR, "indexnow.json");
  if (!fs.existsSync(file)) return console.log("IndexNow: sin indexnow.json (falta config.indexNowKey).");
  const now = JSON.parse(fs.readFileSync(file, "utf8"));
  let prev = {};
  try { prev = JSON.parse(fs.readFileSync(PREV, "utf8")).urls || {}; } catch {}
  const urlList = Object.entries(now.urls).filter(([u, h]) => prev[u] !== h).map(([u]) => u);
  if (!urlList.length) return console.log("IndexNow: no hay páginas nuevas o cambiadas.");
  const body = JSON.stringify({ host: now.host, key: now.key, keyLocation: `https://${now.host}/${now.key}.txt`, urlList: urlList.slice(0, 10000) });
  for (const ep of ENDPOINTS) {
    try {
      const res = await fetch(ep, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body });
      console.log(`IndexNow: ${ep} → ${res.status} (${urlList.length} URLs)`);
    } catch (e) { console.log(`IndexNow: error con ${ep}:`, e.message); }
  }
};
