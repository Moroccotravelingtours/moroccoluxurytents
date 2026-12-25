# moroccoluxurytents.com

Web estática (HTML, sin WordPress), preparada para Netlify, en 10 idiomas:
inglés (`/`), español (`/es/`), francés (`/fr/`), alemán (`/de/`), italiano (`/it/`),
neerlandés (`/nl/`), portugués (`/pt/`), polaco (`/pl/`), chino simplificado (`/zh/`) y ruso (`/ru/`).

## Cambiar textos, teléfono o email
- Teléfono, email y dirección: `src/data.js`, en la parte superior (`config`)
- Inglés y español: actividades, jaimas y experiencias en `src/data.js`; textos generales (portada, FAQ…) en `src/build.js`, en el objeto `T`; artículos en `src/blog.js`
- Los demás idiomas: un archivo por idioma en `src/i18n/` (`fr.js`, `de.js`, `it.js`, `nl.js`, `pt.js`, `pl.js`, `zh.js`). Cada archivo tiene todos los textos de ese idioma: menú, portada, actividades, jaimas, paquetes, traslados y artículos del blog
- Después de cambiar algo: `node src/build.js` (Netlify lo hace solo si usas GitHub)

## Añadir una actividad o un artículo nuevo
Añádelo en inglés y español (`src/data.js` o `src/blog.js`) **y también** en cada archivo de `src/i18n/`, con la misma clave (el slug en inglés). Si falta en algún idioma, `node src/build.js` muestra un error que dice qué falta y dónde.

## SEO multilingüe (ya configurado)
- Cada página tiene su versión en los 9 idiomas, enlazadas entre sí con `hreflang` (Google muestra a cada persona la versión de su idioma)
- URLs traducidas con palabras clave (por ejemplo `/fr/activites/quad-merzouga/`, `/de/aktivitaeten/kameltour-merzouga/`)
- Títulos y descripciones con las palabras clave que busca la gente en cada idioma
- `sitemap.xml` con todas las páginas y sus versiones en cada idioma
- Menú de idiomas en la cabecera y lista de idiomas en el pie de todas las páginas
- Datos estructurados (schema.org) en cada idioma

## Fotos
Sube tus fotos a la carpeta `images/` del repositorio de GitHub (botón "Add file > Upload files"), con los nombres de `images/LEEME.txt`. Netlify publica los cambios solo.
Si una foto no existe, la web prueba una de Unsplash y, si no carga, pone una foto real del campamento. Lista de las que faltan: `FOTOS-PENDIENTES.md`.
IMPORTANTE: las jaimas (tent-luxury.jpg, tent-royal.jpg, tent-family.jpg, dinner.jpg) deben ser fotos REALES de tu campamento.

## Publicar
- Rápido: arrastra la carpeta `site` a app.netlify.com/drop
- Con GitHub: sube toda esta carpeta a un repositorio y conéctalo en Netlify (netlify.toml ya está configurado)
- El formulario de contacto funciona automáticamente con Netlify Forms. Hay un formulario por idioma (`booking-en`, `booking-es`, `booking-fr`…); en Netlify > Forms aparecen todos

## Ruso, pagos, Telegram, Yandex e IndexNow (dic. 2026)
- Textos en ruso: `src/i18n/ru.js` (incluye las páginas solo en ruso «Сахара для туристов из России» y «Русскоговорящий гид») y los artículos en `src/i18n/ru-posts.js`
- Formas de pago y opción «guía en ruso» del formulario, en todos los idiomas: `src/payment-text.js`
- Telegram (versión rusa): escribe tu usuario en `config.telegram` (`src/data.js`) y aparece el botón
- Yandex Webmaster: pega el código en `config.yandexVerification` (`src/data.js`)
- IndexNow: la clave está en `config.indexNowKey`; al publicar en Netlify, `netlify/plugins/indexnow` avisa a Yandex y Bing de las páginas nuevas o cambiadas
- `llms.txt` se genera solo al compilar

## Artículos largos y páginas de experiencias
- Textos: `src/content/<idioma>/<clave>.md` (Markdown con cabecera: slug, título, meta description…). Los 10 idiomas son obligatorios.
- Lista, foto principal, fecha y artículos relacionados: `src/articles.js`. Textos de botones, portada de "Experiencias" y nombres de las fotos: `src/articles-text.js`.
- Fotos: `images/webp/<foto>.webp` y `<foto>-sm.webp`; al compilar se publican con un nombre propio en cada idioma.
- `images/no-publicar/`: fotos que no se publican (llevan una marca de agua que no debe aparecer en la web).
- Antes de publicar: `node src/check-content.mjs`, `node src/build.js` y `node src/check-site.mjs`.
- No se escribe ningún precio: solo "Precio a consultar".
