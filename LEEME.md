# moroccoluxurytents.com

Web estática (HTML, sin WordPress), preparada para Netlify, en 9 idiomas:
inglés (`/`), español (`/es/`), francés (`/fr/`), alemán (`/de/`), italiano (`/it/`),
neerlandés (`/nl/`), portugués (`/pt/`), polaco (`/pl/`) y chino simplificado (`/zh/`).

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
Si una foto no existe, la web muestra una foto libre de Unsplash.
IMPORTANTE: las jaimas (tent-luxury.jpg, tent-royal.jpg, tent-family.jpg, dinner.jpg) deben ser fotos REALES de tu campamento.

## Publicar
- Rápido: arrastra la carpeta `site` a app.netlify.com/drop
- Con GitHub: sube toda esta carpeta a un repositorio y conéctalo en Netlify (netlify.toml ya está configurado)
- El formulario de contacto funciona automáticamente con Netlify Forms. Hay un formulario por idioma (`booking-en`, `booking-es`, `booking-fr`…); en Netlify > Forms aparecen todos
