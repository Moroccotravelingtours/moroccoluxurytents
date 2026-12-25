// Generador estático: node src/build.js  → crea la carpeta /site
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { activitySlugsEs, config, photos, activities, tents, packages, transfers, gallery } from "./data.js";
import { posts } from "./blog.js";
import { privacyText } from "./privacy-text.js";
import { legalText } from "./legal-text.js";
import { COLLAB } from "./collab-text.js";
import fr from "./i18n/fr.js";
import de from "./i18n/de.js";
import it from "./i18n/it.js";
import nl from "./i18n/nl.js";
import pt from "./i18n/pt.js";
import pl from "./i18n/pl.js";
import zh from "./i18n/zh.js";
import ru from "./i18n/ru.js";
import { PAY } from "./payment-text.js";
import crypto from "node:crypto";
import { newPosts, experiences, relOld, relAct, readContent, render, photo, photoFile, writePhotos } from "./articles.js";
import { AX } from "./articles-text.js";

// ---------- idiomas ----------
// Para añadir un idioma: crea src/i18n/<código>.js (copia fr.js) y añádelo aquí.
const TR = { fr, de, it, nl, pt, pl, zh, ru };
const LANGS = ["en", "es", ...Object.keys(TR)];
const META = {
  en: { hreflang: "en", label: "English", short: "EN" },
  es: { hreflang: "es", label: "Español", short: "ES" },
  ...Object.fromEntries(Object.entries(TR).map(([k, v]) => [k, v.meta])),
};
const privacyPath = (lang) => R[lang].privacy;
const privacyLang = (lang) => T[lang].lang.toLowerCase();

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, "site");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// ---------- textos de interfaz ----------
const T = {
  en: {
    lang: "en", locale: "en_US",
    nav: { home: "Home", camp: "The Camp", acts: "Activities", exp: "Experiences", contact: "Contact" },
    book: "Book now", whatsapp: "WhatsApp us", enquire: "Enquire", discover: "Discover", all: "See all activities",
    heroKicker: "Luxury desert camp · Merzouga · Erg Chebbi",
    heroTitle: "Sleep in luxury<br>under the Sahara stars",
    heroText: "Private luxury tents in the heart of the Erg Chebbi dunes, with quads, buggies, 4x4 tours, camels and unforgettable nights in the Moroccan desert.",
    introKicker: "Welcome to the Sahara",
    introTitle: "A luxury camp in the golden dunes of Merzouga",
    introText: ["Morocco Luxury Tents is a boutique desert camp set among the highest dunes of Erg Chebbi, the most beautiful sand sea of Morocco. Here, the silence of the Sahara meets the comfort of a five-star hotel.", "Every tent has its own private bathroom with rain shower, real beds and air conditioning. Our local Berber team, born in Merzouga, takes care of every detail: from the camel trek at sunset to the dinner by the fire and the most thrilling adventures in the desert."],
    stats: [["150 m", "high dunes of Erg Chebbi"], ["15+", "desert activities"], ["100%", "private & tailor-made"], ["24/7", "local team on site"]],
    campTitle: "Our luxury tents", campText: "Comfort of a hotel, soul of the desert.",
    amenTitle: "Included in your stay",
    amen: ["Private bathroom with rain shower", "Air conditioning in every tent", "Double washbasin, hair dryer & toiletries", "Comfortable beds & quality linen", "Dinner & breakfast in our restaurant tent", "Berber music by the fire", "Towels & warm blankets", "Pick-up in Merzouga village"],
    actsKicker: "Adventure & culture", actsTitle: "Activities in the Sahara", actsText: "Quads, buggies, 4x4, motorbikes, camels and authentic encounters — all private and organised by our own local team.",
    expKicker: "Desert experiences", expTitle: "Our signature stays", expText: "Every stay is tailor-made. Tell us your dates and we prepare your perfect desert experience.",
    whyTitle: "Why Morocco Luxury Tents",
    why: [["Local Berber team", "We were born in Merzouga. We know every dune, every family and every secret of the desert."], ["Private & exclusive", "Private activities, small camp, personal attention — never mass tourism."], ["Safety first", "Modern vehicles, helmets, expert guides and 24/7 assistance."], ["Tailor-made", "Proposals, honeymoons, families, photographers, groups: we adapt everything."]],
    faqTitle: "Frequently asked questions",
    faq: [["How do I get to the camp?", "We pick you up in Merzouga village and take you to the camp by 4x4 or on a camel. We also organise private transfers from the airports of Errachidia, Ouarzazate, Marrakech, Fes, Casablanca and any city in Morocco."], ["When is the best time to visit?", "From October to May the weather is perfect. Summer is hot during the day but the nights are wonderful, and it is the season of the traditional sand bath."], ["Can I book only activities without sleeping at the camp?", "Yes. All our activities — quads, buggies, 4x4, motorbikes, camels — can be booked separately."], ["What are your prices?", "Every stay is private and tailor-made, so we prepare a personalised quote. Write to us on WhatsApp and you will receive an answer quickly."]],
    ctaTitle: "Your night in the Sahara starts here", ctaText: "Write to us on WhatsApp or send your request — our team answers quickly.",
    galTitle: "Inside our camp", galText: "Real photos of our tents, bathrooms and restaurant.", restTitle: "Our restaurant tent", restText: "Dinner and breakfast are served in our air-conditioned restaurant tent, decorated with hand-carved Berber furniture and windows facing the dunes. Moroccan cuisine prepared every day by our local cooks: harira, tagines, couscous, salads, fruit and mint tea.",
    actInfoTitle: "Good to know before you book", actInfo: ["Every activity is private: only you and your travel companions, with a local guide from Merzouga who knows the dunes of Erg Chebbi by heart.", "Activities start from our luxury camp in Merzouga, so you can combine them with your night in the desert without extra transfers.", "From June to September we plan outdoor activities at sunrise or late afternoon to avoid the heat; from October to May they are pleasant at any time of day.", "Wear closed shoes, light long clothes and sunglasses, and bring a scarf against the sun and the sand. In winter, add a warm jacket for the evening.", "You can combine several activities in one day, for example a buggy ride in the morning and a camel trek at sunset. Write to us on WhatsApp and we will prepare your programme and price."],
    duration: "Duration", level: "Level", highlights: "Highlights", related: "More activities",
    actCta: "Book this activity", actCtaText: "Private activity — price on request. Tell us your date and number of people.",
    contactTitle: "Contact & booking", contactText: "Tell us your dates, the number of guests and the activities you like. We will send you a personalised proposal.",
    form: { name: "Full name", email: "Email", phone: "WhatsApp / phone", dates: "Travel dates", guests: "Number of guests", interest: "Activities that interest you", message: "Your message", send: "Send request", thanks: "Thank you! We will reply very soon." },
    footer: "Luxury desert camp and activities in the Erg Chebbi dunes, Merzouga, Morocco.",
    rights: "All rights reserved.",
    blogKicker: "Travel guide", blogTitle: "Sahara travel guide & tips", blogText: "Practical advice from our local team in Merzouga to prepare your desert trip.", readMore: "Read more", blogPageTitle: "Merzouga & Sahara Travel Blog | Morocco Luxury Tents", blogPageDesc: "Travel tips for Merzouga and the Sahara: best time to visit, how to get there, which activities to choose and what to pack.",
    homeTitle: "Luxury Desert Camp in Merzouga | Morocco Luxury Tents",
    homeDesc: "Luxury desert camp in Merzouga, Erg Chebbi: private luxury tents, quad and buggy rides, 4x4 tours, camel treks, motorbikes and dinners in the Sahara dunes.",
    campPageTitle: "Luxury Tents in Merzouga — Our Desert Camp | Morocco Luxury Tents",
    campPageDesc: "Discover our luxury tents in the Erg Chebbi dunes of Merzouga: private bathrooms, king-size beds, dinner by the fire and the Sahara stars.",
    actsPageTitle: "Merzouga Activities: Quad, Buggy, 4x4, Camel | Morocco Luxury Tents",
    actsPageDesc: "All activities in Merzouga desert: quad biking, dune buggy, 4x4 tours, enduro motorbike, camel trek, sandboarding, stargazing and cultural tours.",
    contactPageTitle: "Contact & Booking | Morocco Luxury Tents Merzouga",
    contactPageDesc: "Book your luxury tent and desert activities in Merzouga. Contact us on WhatsApp or by email for a personalised proposal.",
    waHello: "Hello, I would like information about the luxury camp in Merzouga.", waInterest: "Hello, I am interested in: ", waBook: "Hello, I would like to book: ",
    datesPh: "e.g. 12–14 March", addressLabel: "Address", langMenu: "Language",
  },
  es: {
    lang: "es", locale: "es_ES",
    nav: { home: "Inicio", camp: "El campamento", acts: "Actividades", exp: "Experiencias", contact: "Contacto" },
    book: "Reservar", whatsapp: "Escríbenos por WhatsApp", enquire: "Consultar", discover: "Descubrir", all: "Ver todas las actividades",
    heroKicker: "Campamento de lujo · Merzouga · Erg Chebbi",
    heroTitle: "Duerme en el lujo<br>bajo las estrellas del Sáhara",
    heroText: "Jaimas privadas de lujo en el corazón de las dunas de Erg Chebbi, con quads, buggies, tours en 4x4, dromedarios y noches inolvidables en el desierto de Marruecos.",
    introKicker: "Bienvenidos al Sáhara",
    introTitle: "Un campamento de lujo en las dunas doradas de Merzouga",
    introText: ["Morocco Luxury Tents es un campamento boutique situado entre las dunas más altas de Erg Chebbi, el mar de arena más bonito de Marruecos. Aquí, el silencio del Sáhara se une a la comodidad de un hotel de cinco estrellas.", "Cada jaima tiene su propio baño privado con ducha de lluvia, camas de verdad y aire acondicionado. Nuestro equipo bereber, nacido en Merzouga, cuida cada detalle: desde el paseo en dromedario al atardecer hasta la cena junto al fuego y las aventuras más emocionantes del desierto."],
    stats: [["150 m", "de altura en las dunas de Erg Chebbi"], ["15+", "actividades en el desierto"], ["100%", "privado y a medida"], ["24/7", "equipo local en el campamento"]],
    campTitle: "Nuestras jaimas de lujo", campText: "La comodidad de un hotel, el alma del desierto.",
    amenTitle: "Incluido en tu estancia",
    amen: ["Baño privado con ducha de lluvia", "Aire acondicionado en cada jaima", "Doble lavabo, secador y productos de baño", "Camas cómodas y ropa de cama de calidad", "Cena y desayuno en nuestra jaima restaurante", "Música bereber junto al fuego", "Toallas y mantas calientes", "Recogida en el pueblo de Merzouga"],
    actsKicker: "Aventura y cultura", actsTitle: "Actividades en el Sáhara", actsText: "Quads, buggies, 4x4, motos, dromedarios y encuentros auténticos: todo privado y organizado por nuestro propio equipo local.",
    expKicker: "Experiencias en el desierto", expTitle: "Nuestras estancias exclusivas", expText: "Cada estancia es a medida. Dinos tus fechas y preparamos tu experiencia perfecta en el desierto.",
    whyTitle: "Por qué Morocco Luxury Tents",
    why: [["Equipo bereber local", "Nacimos en Merzouga. Conocemos cada duna, cada familia y cada secreto del desierto."], ["Privado y exclusivo", "Actividades privadas, campamento pequeño y atención personal: nunca turismo de masas."], ["La seguridad primero", "Vehículos modernos, cascos, guías expertos y asistencia 24/7."], ["A medida", "Pedidas de mano, lunas de miel, familias, fotógrafos, grupos: lo adaptamos todo."]],
    faqTitle: "Preguntas frecuentes",
    faq: [["¿Cómo llego al campamento?", "Te recogemos en el pueblo de Merzouga y te llevamos al campamento en 4x4 o en dromedario. También organizamos traslados privados desde los aeropuertos de Errachidia, Ouarzazate, Marrakech, Fez, Casablanca y cualquier ciudad de Marruecos."], ["¿Cuál es la mejor época para ir?", "De octubre a mayo el clima es perfecto. En verano hace calor de día pero las noches son maravillosas, y es la temporada del baño de arena tradicional."], ["¿Puedo reservar solo actividades sin dormir en el campamento?", "Sí. Todas nuestras actividades —quads, buggies, 4x4, motos, dromedarios— se pueden reservar por separado."], ["¿Cuáles son vuestros precios?", "Cada estancia es privada y a medida, por eso preparamos un presupuesto personalizado. Escríbenos por WhatsApp y te respondemos enseguida."]],
    ctaTitle: "Tu noche en el Sáhara empieza aquí", ctaText: "Escríbenos por WhatsApp o envía tu solicitud: nuestro equipo responde rápido.",
    galTitle: "Dentro de nuestro campamento", galText: "Fotos reales de nuestras jaimas, baños y restaurante.", restTitle: "Nuestra jaima restaurante", restText: "La cena y el desayuno se sirven en nuestra jaima restaurante con aire acondicionado, decorada con muebles bereberes tallados a mano y ventanas frente a las dunas. Cocina marroquí preparada cada día por nuestros cocineros locales: harira, tajines, cuscús, ensaladas, fruta y té a la menta.",
    actInfoTitle: "Información útil antes de reservar", actInfo: ["Todas las actividades son privadas: solo tú y tus acompañantes, con un guía local de Merzouga que conoce de memoria las dunas de Erg Chebbi.", "Las actividades salen de nuestro campamento de lujo en Merzouga, así que puedes combinarlas con tu noche en el desierto sin traslados extra.", "De junio a septiembre organizamos las actividades al amanecer o al final de la tarde para evitar el calor; de octubre a mayo se disfrutan a cualquier hora.", "Lleva calzado cerrado, ropa larga y ligera y gafas de sol, y un pañuelo contra el sol y la arena. En invierno, añade una chaqueta de abrigo para la noche.", "Puedes combinar varias actividades en un mismo día, por ejemplo un buggy por la mañana y un paseo en dromedario al atardecer. Escríbenos por WhatsApp y te preparamos el programa y el precio."],
    duration: "Duración", level: "Nivel", highlights: "Lo más destacado", related: "Más actividades",
    actCta: "Reservar esta actividad", actCtaText: "Actividad privada, precio bajo petición. Dinos tu fecha y el número de personas.",
    contactTitle: "Contacto y reservas", contactText: "Dinos tus fechas, el número de personas y las actividades que te gustan. Te enviaremos una propuesta personalizada.",
    form: { name: "Nombre completo", email: "Email", phone: "WhatsApp / teléfono", dates: "Fechas del viaje", guests: "Número de personas", interest: "Actividades que te interesan", message: "Tu mensaje", send: "Enviar solicitud", thanks: "¡Gracias! Te responderemos muy pronto." },
    footer: "Campamento de lujo y actividades en las dunas de Erg Chebbi, Merzouga, Marruecos.",
    rights: "Todos los derechos reservados.",
    blogKicker: "Guía de viaje", blogTitle: "Guía y consejos para el Sáhara", blogText: "Consejos prácticos de nuestro equipo local en Merzouga para preparar tu viaje al desierto.", readMore: "Leer más", blogPageTitle: "Blog de viaje de Merzouga y el Sáhara | Morocco Luxury Tents", blogPageDesc: "Consejos de viaje para Merzouga y el Sáhara: mejor época, cómo llegar, qué actividades elegir y qué llevar.",
    homeTitle: "Campamento de lujo en Merzouga | Morocco Luxury Tents",
    homeDesc: "Campamento de lujo en el desierto de Merzouga, Erg Chebbi: jaimas privadas, quads, buggies, tours en 4x4, dromedarios, motos y cenas en las dunas del Sáhara.",
    campPageTitle: "Jaimas de lujo en Merzouga: nuestro campamento | Morocco Luxury Tents",
    campPageDesc: "Descubre nuestras jaimas de lujo en las dunas de Erg Chebbi, Merzouga: baño privado, camas king-size, cena junto al fuego y las estrellas del Sáhara.",
    actsPageTitle: "Actividades en Merzouga: quad, buggy, 4x4, dromedario | Morocco Luxury Tents",
    actsPageDesc: "Todas las actividades en el desierto de Merzouga: quads, buggies, tours en 4x4, moto enduro, dromedarios, sandboard, estrellas y tours culturales.",
    contactPageTitle: "Contacto y reservas | Morocco Luxury Tents Merzouga",
    contactPageDesc: "Reserva tu jaima de lujo y tus actividades en Merzouga. Contáctanos por WhatsApp o email para una propuesta personalizada.",
    waHello: "Hola, me gustaría información sobre el campamento de lujo en Merzouga.", waInterest: "Hola, me interesa: ", waBook: "Hola, quiero reservar: ",
    datesPh: "ej. 12–14 marzo", addressLabel: "Dirección", langMenu: "Idioma",
  },
};

// ---------- rutas por idioma ----------
const BASE = {
  en: { home: "/", camp: "/luxury-camp/", acts: "/activities/", contact: "/contact/", transfers: "/airport-transfers/", blog: "/blog/", privacy: "/privacy/" },
  es: { home: "/es/", camp: "/es/campamento/", acts: "/es/actividades/", contact: "/es/contacto/", transfers: "/es/traslados/", blog: "/es/blog/", privacy: "/es/privacidad/" },
  ...Object.fromEntries(Object.entries(TR).map(([k, v]) => [k, v.routes])),
};
// título SEO: añade el primer sufijo que quepa en 60 caracteres; si ninguno cabe, solo el nombre
const fitTitle = (name, suffixes) => { for (const sx of suffixes) if ((name + sx).length <= 60) return name + sx; return name; };

// slugs de actividades y artículos en cada idioma (en/es usan el slug inglés de siempre)
activities.forEach(a => { a.slugs = { en: a.slug, es: activitySlugsEs[a.slug] || a.slug }; });
posts.forEach(p => { p.slugs = { en: p.slug, es: p.slugEs }; p.rel = relOld[p.slug] || []; });
// artículos largos y páginas de experiencias (src/content, en Markdown)
for (const p of [...newPosts, ...experiences]) {
  p.slugs = {};
  for (const l of LANGS) { p[l] = readContent(l, p.slug); p.slugs[l] = p[l].slug; }
}
posts.unshift(...newPosts);
for (const l of LANGS) if (new Set(posts.map(p => p.slugs[l] ?? p.slug + "?")).size !== posts.length) throw new Error(`Slugs de artículos repetidos en ${l}`);
const R = Object.fromEntries(LANGS.map(l => [l, {
  ...BASE[l],
  act: s => `${BASE[l].acts}${activities.find(a => a.slug === s).slugs[l]}/`,
  post: p => `${BASE[l].blog}${p.slugs[l]}/`,
  exps: AX[l].exps,
  exp: s => `${AX[l].exps}${experiences.find(e => e.slug === s).slugs[l]}/`,
}]));
// página de colaboraciones con bloggers (src/collab-text.js)
for (const l of LANGS) R[l].collab = COLLAB[l].path;
// condiciones y "quiénes somos" (src/legal-text.js)
const LEGAL_ROUTES = {
  en: ["/terms/", "/about-us/"], es: ["/es/condiciones/", "/es/quienes-somos/"], fr: ["/fr/conditions-generales/", "/fr/qui-sommes-nous/"],
  de: ["/de/agb/", "/de/ueber-uns/"], it: ["/it/condizioni/", "/it/chi-siamo/"], nl: ["/nl/voorwaarden/", "/nl/over-ons/"],
  pt: ["/pt/termos/", "/pt/quem-somos/"], pl: ["/pl/warunki/", "/pl/o-nas/"], zh: ["/zh/terms/", "/zh/about-us/"],
  ru: ["/ru/usloviya/", "/ru/o-nas/"],
};
for (const l of LANGS) { if (!LEGAL_ROUTES[l]) throw new Error(`Faltan las rutas legales en ${l}`); [R[l].terms, R[l].about] = LEGAL_ROUTES[l]; }
const legal = (lang) => legalText(privacyLang(lang), { brand: config.brand, site: "moroccoluxurytents.com", email: config.email, wa: config.whatsappDisplay });

// enlaces internos en los textos traducidos: {act:slug} {post:slug} {acts} {contact} {camp} {transfers} {blog}
const links = (lang, html) => html
  .replace(/\{act:([a-z0-9-]+)\}/g, (_, s) => R[lang].act(s))
  .replace(/\{post:([a-z0-9-]+)\}/g, (_, s) => R[lang].post(posts.find(p => p.slug === s)))
  .replace(/\{exp:([a-z0-9-]+)\}/g, (_, s) => R[lang].exp(s))
  .replace(/\{(exps|acts|contact|camp|transfers|blog|home|russia|guide)\}/g, (_, k) => { if (!R[lang][k]) throw new Error(`Enlace {${k}} no existe en ${lang}`); return R[lang][k]; });

// ---------- cargar traducciones ----------
const EXTRA = {}; // páginas propias de un idioma: EXTRA[lang][clave]
for (const [lang, tr] of Object.entries(TR)) {
  T[lang] = { ...tr.ui, lang: tr.meta.htmlLang, locale: tr.meta.locale };
  activities.forEach(a => {
    const d = tr.activities[a.slug];
    if (!d) throw new Error(`Falta la actividad ${a.slug} en ${lang}.js`);
    a[lang] = d; a.slugs[lang] = d.slug || a.slug;
  });
  tents.forEach((x, i) => { x[lang] = tr.tents[i]; });
  packages.forEach((x, i) => { x[lang] = tr.packages[i]; });
  transfers[lang] = tr.transfers;
  // páginas que solo existen en este idioma (p. ej. /ru/sahara-iz-rossii/)
  for (const [k, pg] of Object.entries(tr.pages || {})) { R[lang][k] = pg.path; (EXTRA[lang] ||= {})[k] = pg; }
  posts.filter(p => !p.long).forEach(p => {
    const d = tr.posts[p.slug];
    if (!d) throw new Error(`Falta el artículo ${p.slug} en ${lang}.js`);
    p[lang] = d; p.slugs[lang] = d.slug;
  });
}
// resolver enlaces después de conocer todos los slugs
for (const lang of Object.keys(TR)) posts.filter(p => !p.long).forEach(p => { p[lang] = { ...p[lang], body: links(lang, p[lang].body) }; });
for (const lang of Object.keys(TR)) {
  if (T[lang].extra) T[lang].extra = Object.fromEntries(Object.entries(T[lang].extra).map(([k, v]) => [k, links(lang, v)]));
  for (const pg of Object.values(EXTRA[lang] || {})) pg.sections = pg.sections.map(x => ({ ...x, p: (x.p || []).map(y => links(lang, y)), items: (x.items || []).map(y => links(lang, y)), after: x.after ? links(lang, x.after) : "" }));
}
for (const l of LANGS) if (!PAY[l]) throw new Error(`Faltan las formas de pago en ${l} (src/payment-text.js)`);
// comprobación: todas las claves de interfaz existen en cada idioma
for (const l of LANGS) for (const k of Object.keys(T.en)) if (T[l][k] === undefined) throw new Error(`Falta "${k}" en ${l}`);

// ruta de cada página en cada idioma (clave → ruta)
// idiomas en los que existe una página (las páginas "page:x" solo existen en su idioma)
const langsFor = key => key.startsWith("page:") ? LANGS.filter(l => EXTRA[l]?.[key.slice(5)]) : LANGS;
function pathFor(key, lang) {
  const [k, s] = key.split(":");
  if (k === "page") return EXTRA[lang][s].path;
  if (k === "act") return R[lang].act(s);
  if (k === "exp") return R[lang].exp(s);
  if (k === "post") return R[lang].post(posts.find(p => p.slug === s));
  return R[lang][k];
}

// ---------- utilidades ----------
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const unsplash = (id, w) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
function img(key, alt, w = 1200, cls = "", eager = false, lang = "en") {
  if (!photos[key]) return photo(lang, key, alt, { eager, sizes: w > 1000 ? "100vw" : "(max-width:720px) 92vw, 400px" });
  const p = photos[key];
  const attrs = `class="${cls}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"`;
  if (hasLocal(p.file)) return `<img src="/images/${p.file}" ${attrs}>`;
  // foto pendiente: Unsplash y, si no carga, una foto real del campamento (con su propio alt)
  return `<img src="${esc(unsplash(p.unsplash, w))}" ${attrs} onerror="this.onerror=null;this.alt=document.body.dataset.alt;this.src='/images/${p.mientras}'">`;
}
// imagen para redes sociales: siempre una foto propia publicada en /images (si la clave es de Unsplash, las dunas)
const hasLocal = f => fs.existsSync(path.join(root, "images", f));
const ogUrl = (key, lang) => config.domain + (photos[key] ? `/images/${hasLocal(photos[key].file) ? photos[key].file : "4x4-2.jpg"}` : `/images/${key}.jpg`);
const wa = (lang, text) => `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text || T[lang].waHello)}`;
const shortName = d => d.menu || d.name.split(" (")[0].split(" in the")[0].split(" en las")[0];

const ICONS = {
  quad: '<path d="M5 17a3 3 0 1 0 0-.01M19 17a3 3 0 1 0 0-.01M8 17h8M7 11l2-4h5l3 4M4 13l3-2h11l2 2"/>',
  buggy: '<path d="M5 17a3 3 0 1 0 0-.01M19 17a3 3 0 1 0 0-.01M8 17h8M6 12l3-6h6l3 6M9 6l-1 6M15 6l1 6M4 12h16"/>',
  jeep: '<path d="M6 17a2 2 0 1 0 0-.01M18 17a2 2 0 1 0 0-.01M3 15V9l2-3h10l3 4h3v5M8 15h8M5 9h13"/>',
  moto: '<path d="M5 17a3 3 0 1 0 0-.01M19 17a3 3 0 1 0 0-.01M8 17l4-6h4l3 6M12 11l-2-3H7M15 8h3"/>',
  camel: '<path d="M3 20v-6l2-4 3 1 2-4 3 3 3-1 2 3 3 1v7M7 20v-5M17 20v-5M20 11l1-3"/>',
  board: '<path d="M4 18c4-1 9-5 13-11M3 21h18M15 5l3 3"/>',
  star: '<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
  dinner: '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>',
  music: '<path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z"/>',
  tent: '<path d="M2 20L12 4l10 16zM12 4v16M8 20l4-6 4 6"/>',
  fossil: '<path d="M12 12m-1 0a1 1 0 1 0 2 0 3 3 0 0 0-6 0 5 5 0 0 0 10 0 7 7 0 0 0-14 0 9 9 0 0 0 9 9"/>',
  sun: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  market: '<path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8"/>',
  camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  wa: '<path d="M3 21l1.7-5A9 9 0 1 1 8 19.4zM9 8.5c0 4 2.5 6.5 6.5 6.5l1-1.6-2-1-1 1c-1.2-.5-2.4-1.7-2.9-2.9l1-1-1-2z"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  clock: '<path d="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"/>',
  gauge: '<path d="M12 14l4-4M3.5 18a9 9 0 1 1 17 0z"/>',
};
const icon = (n, s = 24) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

// ---------- Google Analytics 4 / Google Ads / Meta Pixel ----------
// IDs: tracking.config.json or Netlify env vars (env wins). With no IDs nothing loads. Logic: src/tracking.js
const trackFile = JSON.parse(fs.readFileSync(path.join(root, "tracking.config.json"), "utf8"));
const tenv = (k, v) => (process.env[k] || v || "").trim();
const TRACKING = {
  ga4: tenv("NEXT_PUBLIC_GA4_ID", trackFile.ga4),
  googleAds: tenv("NEXT_PUBLIC_GOOGLE_ADS_ID", trackFile.googleAds),
  adsLeadLabel: tenv("NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL", trackFile.adsLeadLabel),
  adsWhatsappLabel: tenv("NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL", trackFile.adsWhatsappLabel),
  adsContactLabel: tenv("NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL", trackFile.adsContactLabel),
  metaPixel: tenv("NEXT_PUBLIC_META_PIXEL_ID", trackFile.metaPixel),
  privacyUrl: "",
};
const trackingOn = !!(TRACKING.ga4 || TRACKING.googleAds || TRACKING.metaPixel);
const trackingTags = (lang) => trackingOn
  ? `<script>window.TRACKING_CONFIG=${JSON.stringify({ ...TRACKING, privacyUrl: privacyPath(lang) }).replace(/</g, "\\u003c")};</script>\n<script src="/tracking.js" defer></script>\n` +
    `<script>if(location.search.indexOf('sent=1')>-1){addEventListener('load',function(){window.cmTrack&&window.cmTrack('lead',{form:'booking'})})}</script>`
  : "";

// ---------- layout ----------
function layout({ lang, title, desc, key, body, schema, ogImage = "hero", noindex = false, head = "", ogType = "website" }) {
  // SEO: Google corta los títulos hacia los 60 caracteres -> si es largo, se quita el nombre de la marca del final
  if (title.length > 60) title = title.replace(/\s*[|–—-]\s*Morocco Luxury Tents$/, "").replace(/\s*[|–—-]\s*Merzouga$/, "");
  // y las descripciones se cortan en una palabra completa, a 160 caracteres como máximo
  if (desc && desc.length > 160) desc = desc.slice(0, 157).replace(/\s+\S*$/, "").replace(/[,;:]$/, "") + "…";
  const t = T[lang], r = R[lang];
  const pathname = key === "404" ? "/404.html" : pathFor(key, lang);
  const url = config.domain + pathname;
  const navLink = (href, label) => `<a href="${href}"${href === pathname ? ' aria-current="page"' : ""}>${label}</a>`;
  const alts = key === "404" ? [] : langsFor(key).map(l => [l, pathFor(key, l)]);
  const hreflangs = alts.length ? alts.map(([l, p]) => `<link rel="alternate" hreflang="${META[l].hreflang}" href="${config.domain + p}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${config.domain + pathFor(key, langsFor(key).includes("en") ? "en" : lang)}">` : "";
  const langMenu = `<details class="langs"><summary aria-label="${esc(t.langMenu)}">${META[lang].short}</summary><ul>${(alts.length > 1 ? alts : LANGS.map(l => [l, l === lang && alts.length ? alts[0][1] : R[l].home])).map(([l, p]) => `<li><a href="${p}" hreflang="${META[l].hreflang}" lang="${T[l].lang}"${l === lang ? ' aria-current="true"' : ""}>${META[l].label}</a></li>`).join("")}</ul></details>`;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}<link rel="canonical" href="${url}">
${hreflangs}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${config.brand}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.locale}">
${LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${T[l].locale}">`).join("\n")}
<meta property="og:image" content="${ogUrl(ogImage, lang)}">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogUrl(ogImage, lang)}">
<meta name="theme-color" content="#1c140d">
<meta name="facebook-domain-verification" content="b3r9hwkxx46ptgv0x0hoq2pr77i6pw">
${head}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${(schema || []).map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n")}
${trackingTags(lang)}
</head>
<body data-alt="${esc(T[lang].galTitle)}">
<header class="site-header" id="top">
  <div class="wrap header-inner">
    <a class="logo" href="${r.home}" aria-label="${config.brand}">
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 32 L20 8 L36 32 Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M20 8 V32 M14 32 L20 23 L26 32" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="31" cy="9" r="2" fill="currentColor"/></svg>
      <span><b>Morocco</b> Luxury Tents</span>
    </a>
    <nav class="nav" id="nav">
      ${navLink(r.home, t.nav.home)}
      ${navLink(r.camp, t.nav.camp)}
      ${navLink(r.acts, t.nav.acts)}
      <div class="nav-drop">${navLink(r.exps, t.nav.exp)}<ul>${experiences.map(e => `<li>${navLink(r.exp(e.slug), esc(e[lang].nav))}</li>`).join("")}</ul></div>
      ${navLink(r.blog, t.blogLabel || "Blog")}
      ${navLink(r.contact, t.nav.contact)}
      ${langMenu}
      <a class="btn btn-gold btn-sm" href="${wa(lang)}" target="_blank" rel="noopener">${t.book}</a>
    </nav>
    <button class="menu-btn" aria-label="Menu" aria-controls="nav" aria-expanded="false" onclick="var n=document.getElementById('nav');var o=n.classList.toggle('open');this.setAttribute('aria-expanded',o)">${icon("menu")}</button>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <div class="logo logo-footer"><span><b>Morocco</b> Luxury Tents</span></div>
      <p>${t.footer}</p>
    </div>
    <div>
      <h4>${t.nav.acts}</h4>
      <ul>${activities.filter(a => a.featured).map(a => `<li><a href="${r.act(a.slug)}">${shortName(a[lang])}</a></li>`).join("")}</ul>
    </div>
    <div>
      <h4>${t.nav.contact}</h4>
      <ul>
        <li><a href="${wa(lang)}" target="_blank" rel="noopener">WhatsApp ${config.whatsappDisplay}</a></li>
        <li><a href="mailto:${config.email}">${config.email}</a></li>
        <li>${t.address || config.address}</li>
        ${experiences.map(e => `<li><a href="${r.exp(e.slug)}">${esc(e[lang].nav)}</a></li>`).join("")}
        <li><a href="${r.transfers}">${transfers[lang].title}</a></li>
        <li><a href="${r.collab}">${COLLAB[lang].nav}</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-bottom">© ${new Date().getFullYear()} ${config.brand} · ${t.rights} · <a href="${r.about}">${esc(legal(lang).nav.about)}</a> · <a href="${r.terms}">${esc(legal(lang).nav.terms)}</a> · <a href="${privacyPath(lang)}">${privacyText(privacyLang(lang), { site: "", email: "" }).title}</a><br><small>${esc(legal(lang).company)}</small></div>
  <nav class="wrap footer-langs" aria-label="${esc(t.langMenu)}">${LANGS.map(l => `<a href="${R[l].home}" hreflang="${META[l].hreflang}" lang="${T[l].lang}">${META[l].label}</a>`).join("")}</nav>
</footer>
<a class="wa-float" href="${wa(lang)}" target="_blank" rel="noopener" aria-label="${t.whatsapp}">${icon("wa", 28)}</a>
<script>
var h=document.querySelector('.site-header');function s(){h.classList.toggle('scrolled',window.scrollY>40)}s();addEventListener('scroll',s,{passive:true});
var io='IntersectionObserver'in window&&new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});
document.addEventListener('click',function(e){document.querySelectorAll('details.langs[open]').forEach(function(d){if(!d.contains(e.target))d.open=false})});
</script>
</body>
</html>`;
}

// ---------- bloques ----------
const card = (a, lang) => {
  const d = a[lang];
  return `<a class="act-card reveal" href="${R[lang].act(a.slug)}">
  <div class="act-img">${img(a.photo, d.name, 800)}</div>
  <div class="act-body">
    <span class="act-icon">${icon(a.icon, 22)}</span>
    <h3>${d.name}</h3>
    <p>${d.short}</p>
    <span class="meta">${icon("clock", 16)} ${d.duration}</span>
  </div>
</a>`;
};

const postCard = (p, lang) => `<a class="act-card reveal" href="${R[lang].post(p)}">
  <div class="act-img">${img(p.photo, p[lang].title, 800, "", false, lang)}</div>
  <div class="act-body"><h3>${p[lang].title}</h3><p>${p.long ? esc(p[lang].desc) : p[lang].intro}</p><span class="meta">${T[lang].readMore} →</span></div>
</a>`;

const expCard = (e, lang) => `<a class="act-card reveal" href="${R[lang].exp(e.slug)}">
  <div class="act-img">${img(e.photo, e[lang].title, 800, "", false, lang)}</div>
  <div class="act-body"><h3>${esc(e[lang].nav)}</h3><p>${esc(e[lang].short)}</p><span class="meta">${AX[lang].price} · ${AX[lang].see} →</span></div>
</a>`;
// lista de guías relacionadas (enlaces internos con el título como texto)
const relatedList = (lang, keys) => keys?.length ? `<nav class="rel-guides" aria-label="${esc(AX[lang].related)}"><h2>${AX[lang].related}</h2><ul>${keys.map(k => {
  if (k.startsWith("e:")) { const e = experiences.find(x => x.slug === k.slice(2)); return `<li><a href="${R[lang].exp(e.slug)}">${esc(e[lang].title)}</a></li>`; }
  const p = posts.find(x => x.slug === k); if (!p) throw new Error(`Artículo relacionado desconocido: ${k}`);
  return `<li><a href="${R[lang].post(p)}">${p.long ? esc(p[lang].title) : p[lang].title}</a></li>`;
}).join("")}</ul></nav>` : "";
const bookBlock = (lang, subject) => `<aside class="post-cta"><p class="price">${AX[lang].price}</p><p>${AX[lang].priceText}</p><div class="btns"><a class="btn btn-gold" href="${wa(lang, T[lang].waInterest + subject)}" target="_blank" rel="noopener">${icon("wa", 20)} ${T[lang].whatsapp}</a><a class="btn btn-ghost" href="${R[lang].contact}">${AX[lang].form}</a></div></aside>`;
const crumbs = (lang, items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([n, u]) => `<li>${u ? `<a href="${u}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`}</li>`).join("")}</ol></nav>`;
const crumbSchema = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, ...(u ? { item: config.domain + u } : {}) })) });
const publisher = { "@type": "Organization", name: config.brand, url: config.domain, logo: { "@type": "ImageObject", url: config.domain + "/images/tent-suite.jpg" } };
// página larga (artículo o experiencia): migas, índice, texto, FAQ, reserva y guías relacionadas
function longPage(lang, p, { key, url, crumbItems, schemaExtra = [], articleType }) {
  const d = p[lang], book = bookBlock(lang, d.title);
  const x = render(links(lang, d.md), { lang, cta: book });
  return layout({
    lang, title: d.metaTitle, desc: d.desc, key, ogImage: p.photo, ogType: "article",
    schema: [{ "@context": "https://schema.org", "@type": articleType, headline: d.title, description: d.desc, datePublished: p.date || "2026-12-25", dateModified: p.date || "2026-12-25", inLanguage: META[lang].hreflang, image: [config.domain + photoFile(lang, p.photo) + ".webp"], mainEntityOfPage: config.domain + url, author: { "@type": "Organization", name: config.brand, url: config.domain }, publisher },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: x.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      crumbSchema(crumbItems), ...schemaExtra],
    body: `<section class="page-hero">
  <div class="hero-bg">${photo(lang, p.photo, d.title, { eager: true, sizes: "100vw" })}</div>
  <div class="wrap page-hero-inner">${crumbs(lang, crumbItems)}
    <h1>${esc(d.title)}</h1>
    <p class="lead">${esc(d.intro)}</p>
  </div>
</section>
<section class="section"><article class="wrap narrow prose long">
<nav class="toc" aria-label="${esc(AX[lang].toc)}"><h2>${AX[lang].toc}</h2><ol>${x.toc.map(([id, h]) => `<li><a href="#${id}">${h.replace(/<[^>]+>/g, "")}</a></li>`).join("")}</ol></nav>
${x.body}
${x.faqHtml}
${book}
${relatedList(lang, p.rel)}
</article></section>`,
  });
}

const galleryBlock = (lang, n) => `<section class="section">
  <div class="wrap">
    <div class="head reveal"><p class="kicker kdark">${T[lang].nav.camp}</p><h2>${T[lang].galTitle}</h2><p>${T[lang].galText}</p></div>
    <div class="gallery">${gallery.slice(0, n).map((f, i) => `<a class="g-item reveal" href="/images/${f}" target="_blank" rel="noopener"><img src="/images/${f}" alt="${esc(T[lang].galTitle)} ${i + 1}" loading="lazy" decoding="async"></a>`).join("")}</div>
    ${n < gallery.length ? `<div class="center"><a class="btn btn-dark" href="${R[lang].camp}#gallery">${T[lang].discover}</a></div>` : ""}
  </div>
</section>`;

const transferBlock = (lang, full) => {
  const x = transfers[lang];
  return `<section class="section dark">
  <div class="wrap split">
    <div class="reveal">
      <p class="kicker">${x.kicker}</p>
      <h2>${x.title}</h2>
      <p>${x.text}</p>
      <ul class="amen one">${x.points.map(p => `<li>${icon("check", 18)} ${p}</li>`).join("")}</ul>
      ${full ? "" : `<a class="btn btn-gold" href="${R[lang].transfers}">${T[lang].discover}</a>`}
    </div>
    <div class="reveal">
      <h3 class="air-title">${x.airportsTitle}</h3>
      <table class="air"><tbody>${(x.airports || transfers.airports).map(([a, t]) => `<tr><td>${icon("jeep", 18)} ${a}</td><td>${t}</td></tr>`).join("")}</tbody></table>
      <p class="air-note">${x.timeLabel}. ${x.note}</p>
    </div>
  </div>
</section>`;
};

const cta = (lang) => {
  const t = T[lang];
  return `<section class="cta">
  <div class="cta-bg">${img("camel2", t.ctaAlt || "Sahara", 1800)}</div>
  <div class="wrap cta-inner reveal">
    <h2>${t.ctaTitle}</h2>
    <p>${t.ctaText}</p>
    <div class="btns"><a class="btn btn-gold" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 20)} ${t.whatsapp}</a><a class="btn btn-ghost" href="${R[lang].contact}">${t.nav.contact}</a></div>
  </div>
</section>`;
};

// formas de pago (src/payment-text.js) — página de contacto y páginas propias del idioma
const paymentBlock = (lang, cls = "") => {
  const p = PAY[lang], t = T[lang];
  return `<section class="section${cls}" id="payment"><div class="wrap narrow reveal">
<h2>${p.title}</h2><p>${p.intro}</p>
<ul class="checks">${p.methods.map(m => `<li>${icon("check", 18)} ${m}</li>`).join("")}</ul>
${p.ruNote ? `<p class="pay-note">${p.ruNote}</p><p><a class="btn btn-gold btn-sm" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 18)} WhatsApp</a> ${t.telegram ? telegramBtn(t, "btn-sm") : ""}</p>` : ""}
<p>${p.note} <a href="${R[lang].terms}">${esc(legal(lang).nav.terms)}</a>.</p>
</div></section>`;
};
// Telegram: el botón aparece cuando config.telegram tiene el usuario (src/data.js)
const telegramBtn = (t, size = "full") => config.telegram
  ? `<a class="btn btn-dark ${size}" href="https://t.me/${config.telegram.replace(/^@/, "")}" target="_blank" rel="noopener">${t.telegram}</a>`
  : `<!-- TODO Telegram: escribe tu usuario en config.telegram (src/data.js) y aparecerá aquí el botón "${t.telegram}" -->`;
// Yandex Webmaster: pega el código en config.yandexVerification (src/data.js)
const yandexTag = config.yandexVerification
  ? `<meta name="yandex-verification" content="${config.yandexVerification}">`
  : `<!-- TODO yandex-verification: pega el código de Yandex Webmaster en config.yandexVerification (src/data.js) -->`;

const pageHero = (photo, kicker, title, text) => `<section class="page-hero">
  <div class="hero-bg">${img(photo, title.replace(/<[^>]+>/g, ""), 1920, "", true)}</div>
  <div class="wrap page-hero-inner">
    <p class="kicker">${kicker}</p>
    <h1>${title}</h1>
    ${text ? `<p class="lead">${text}</p>` : ""}
  </div>
</section>`;

const businessSchema = lang => ({
  "@context": "https://schema.org",
  "@type": "Campground",
  name: config.brand,
  url: config.domain + R[lang].home,
  description: T[lang].homeDesc,
  telephone: "+" + config.whatsapp,
  email: config.email,
  image: ogUrl("hero", lang),
  priceRange: "$$$",
  address: { "@type": "PostalAddress", addressLocality: "Merzouga", addressRegion: "Drâa-Tafilalet", postalCode: "52202", addressCountry: "MA" },
  parentOrganization: { "@type": "Organization", name: "STE CORAZON DE MARRUECOS SARL", legalName: "STE CORAZON DE MARRUECOS SARL", identifier: "ICE 003244926000017", address: { "@type": "PostalAddress", streetAddress: "Ksar El Khamlia", addressLocality: "Merzouga", postalCode: "52202", addressRegion: "Errachidia", addressCountry: "MA" } },
  geo: { "@type": "GeoCoordinates", latitude: 31.1, longitude: -3.98 },
  amenityFeature: T[lang].amen.map(n => ({ "@type": "LocationFeatureSpecification", name: n, value: true })),
});
const faqSchema = lang => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: T[lang].faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

// ---------- páginas ----------
const pages = [];
const add = (pathname, lang, key, html) => pages.push([pathname, html, lang, key]);

for (const lang of LANGS) {
  const t = T[lang], r = R[lang];

  // HOME
  add(r.home, lang, "home", layout({
    lang, title: t.homeTitle, desc: t.homeDesc, key: "home", head: yandexTag,
    schema: [businessSchema(lang), faqSchema(lang), { "@context": "https://schema.org", "@type": "WebSite", name: config.brand, url: config.domain + r.home, inLanguage: META[lang].hreflang }],
    body: `
<section class="hero">
  <div class="hero-bg">${img("hero", t.heroKicker, 2000, "", true)}</div>
  <div class="wrap hero-inner">
    <p class="kicker">${t.heroKicker}</p>
    <h1>${t.heroTitle}</h1>
    <p class="lead">${t.heroText}</p>
    <div class="btns">
      <a class="btn btn-gold" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 20)} ${t.book}</a>
      <a class="btn btn-ghost" href="${r.acts}">${t.nav.acts}</a>
    </div>
  </div>
  <a class="scroll-hint" href="#intro" aria-label="Scroll"></a>
</section>

<section class="section intro" id="intro">
  <div class="wrap split">
    <div class="reveal">
      <p class="kicker kdark">${t.introKicker}</p>
      <h2>${t.introTitle}</h2>
      ${t.introText.map(p => `<p>${p}</p>`).join("")}
      <a class="link-arrow" href="${r.camp}">${t.nav.camp} →</a>
    </div>
    <div class="split-img reveal">${img("dunes", t.introTitle, 1200)}</div>
  </div>
  <div class="wrap stats reveal">${t.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>
</section>

<section class="section sand">
  <div class="wrap">
    <div class="head reveal"><p class="kicker kdark">${t.actsKicker}</p><h2>${t.actsTitle}</h2><p>${t.actsText}</p></div>
    <div class="grid-3">${activities.filter(a => a.featured).concat(activities.filter(a => !a.featured).slice(0, 1)).map(a => card(a, lang)).join("")}</div>
    <div class="center"><a class="btn btn-dark" href="${r.acts}">${t.all}</a></div>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    <div class="head reveal"><p class="kicker">${t.nav.camp}</p><h2>${t.campTitle}</h2><p>${t.campText}</p></div>
    <div class="grid-3">${tents.slice(0, 3).map(x => `<article class="tent reveal"><div class="tent-img">${img(x.photo, x[lang].name, 900)}</div><h3>${x[lang].name}</h3><p>${x[lang].text}</p><div class="tags">${x[lang].tags.map(g => `<span>${g}</span>`).join("")}</div></article>`).join("")}</div>
    <div class="center"><a class="btn btn-ghost" href="${r.camp}">${t.discover}</a></div>
  </div>
</section>
${galleryBlock(lang, 6)}

<section class="section" id="experiences">
  <div class="wrap">
    <div class="head reveal"><p class="kicker kdark">${t.expKicker}</p><h2>${t.expTitle}</h2><p>${t.expText}</p></div>
    <div class="grid-3">${packages.map(p => `<article class="pack reveal"><div class="pack-img">${img(p.photo, p[lang].name, 900)}</div><div class="pack-body"><h3>${p[lang].name}</h3><ul>${p[lang].items.map(i => `<li>${icon("check", 16)} ${i}</li>`).join("")}</ul><a class="btn btn-dark btn-sm" href="${wa(lang, t.waInterest + p[lang].name)}" target="_blank" rel="noopener">${t.enquire}</a></div></article>`).join("")}</div>
    <div class="head reveal deserts"><h2>${AX[lang].desertsTitle}</h2></div>
    <div class="grid-3">${experiences.map(e => expCard(e, lang)).join("")}</div>
    <div class="center"><a class="btn btn-dark" href="${r.exps}">${t.nav.exp}</a></div>
  </div>
</section>

${transferBlock(lang, false)}

<section class="section sand">
  <div class="wrap">
    <div class="head reveal"><h2>${t.whyTitle}</h2></div>
    <div class="grid-4">${t.why.map(([h, p], i) => `<div class="why reveal"><span class="num">0${i + 1}</span><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="head reveal"><p class="kicker kdark">${t.blogKicker}</p><h2>${t.blogTitle}</h2><p>${t.blogText}</p></div>
    <div class="grid-3">${posts.slice(0, 3).map(p => postCard(p, lang)).join("")}</div>
    <div class="center"><a class="btn btn-dark" href="${r.blog}">${t.blogLabel || "Blog"}</a></div>
  </div>
</section>

<section class="section sand">
  <div class="wrap narrow">
    <div class="head reveal"><h2>${t.faqTitle}</h2></div>
    ${t.faq.map(([q, a]) => `<details class="faq reveal"><summary>${q}</summary><p>${a}</p></details>`).join("")}
  </div>
</section>
${cta(lang)}`,
  }));

  // CAMP
  add(r.camp, lang, "camp", layout({
    lang, title: t.campPageTitle, desc: t.campPageDesc, key: "camp", schema: [businessSchema(lang)],
    body: `${pageHero("tent4", t.heroKicker, t.campTitle, t.campText)}
<section class="section">
  <div class="wrap split">
    <div class="reveal"><p class="kicker kdark">${t.introKicker}</p><h2>${t.introTitle}</h2>${t.introText.map(p => `<p>${p}</p>`).join("")}</div>
    <div class="split-img reveal">${img("tent2", t.introTitle, 1200)}</div>
  </div>
</section>
<section class="section sand">
  <div class="wrap">
    ${tents.map((x, i) => `<article class="tent-row reveal${i % 2 ? " rev" : ""}"><div class="tent-row-img">${img(x.photo, x[lang].name, 1200)}</div><div class="tent-row-body"><h2>${x[lang].name}</h2><p>${x[lang].text}</p><div class="tags">${x[lang].tags.map(g => `<span>${g}</span>`).join("")}</div><a class="btn btn-dark btn-sm" href="${wa(lang, t.waInterest + x[lang].name)}" target="_blank" rel="noopener">${t.enquire}</a></div></article>`).join("")}
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div class="split-img reveal">${img("restaurant", t.restTitle, 1200)}</div>
    <div class="reveal"><h2>${t.restTitle}</h2><p>${t.restText}</p></div>
  </div>
</section>
<div id="gallery"></div>
${galleryBlock(lang, gallery.length)}
<section class="section dark">
  <div class="wrap">
    <div class="head reveal"><h2>${t.amenTitle}</h2></div>
    <ul class="amen reveal">${t.amen.map(a => `<li>${icon("check", 18)} ${a}</li>`).join("")}</ul>
  </div>
</section>
${cta(lang)}`,
  }));

  // EXPERIENCIAS: portada + una página por desierto
  const hub = AX[lang].hub, hubCrumbs = [[t.nav.home, r.home], [t.nav.exp]];
  add(r.exps, lang, "exps", layout({
    lang, title: hub.metaTitle, desc: hub.desc, key: "exps", ogImage: "tent-suite-3",
    schema: [{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: experiences.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: config.domain + r.exp(e.slug), name: e[lang].title })) }, crumbSchema(hubCrumbs)],
    body: `<section class="page-hero">
  <div class="hero-bg">${photo(lang, "4x4-2", hub.title, { eager: true, sizes: "100vw" })}</div>
  <div class="wrap page-hero-inner">${crumbs(lang, hubCrumbs)}<h1>${hub.title}</h1><p class="lead">${hub.intro}</p></div>
</section>
<section class="section"><div class="wrap">
  <div class="head reveal"><p class="kicker kdark">${t.placeName || "Merzouga"}</p><h2>${t.expTitle}</h2><p>${t.expText}</p></div>
  <div class="grid-3">${packages.map((p, i) => `<article class="pack reveal"><div class="pack-img">${photo(lang, ["tent-luxury", "4x4-3", "tent-suite-5"][i], p[lang].name, { sizes: "(max-width:720px) 92vw, 400px" })}</div><div class="pack-body"><h3>${p[lang].name}</h3><ul>${p[lang].items.map(x => `<li>${icon("check", 16)} ${x}</li>`).join("")}</ul><a class="btn btn-dark btn-sm" href="${wa(lang, t.waInterest + p[lang].name)}" target="_blank" rel="noopener">${t.enquire}</a></div></article>`).join("")}</div>
  <div class="center"><a class="btn btn-dark" href="${r.camp}">${t.nav.camp}</a></div>
</div></section>
<section class="section sand"><div class="wrap">
  <div class="head reveal"><h2>${AX[lang].desertsTitle}</h2></div>
  <div class="grid-3">${experiences.map(e => expCard(e, lang)).join("")}</div>
</div></section>
<section class="section"><div class="wrap narrow prose">${bookBlock(lang, t.nav.exp)}
${relatedList(lang, ["glamping-in-morocco", "zagora-or-merzouga", "marrakech-to-merzouga-desert-tour", "fes-to-merzouga-desert-tour", "how-many-days-in-merzouga", "merzouga-luxury-desert-camp-cost"])}</div></section>`,
  }));
  for (const e of experiences) add(r.exp(e.slug), lang, `exp:${e.slug}`, longPage(lang, e, {
    key: `exp:${e.slug}`, url: r.exp(e.slug), articleType: "Article", crumbItems: [[t.nav.home, r.home], [t.nav.exp, r.exps], [e[lang].nav]],
    schemaExtra: [{ "@context": "https://schema.org", "@type": "TouristTrip", name: e[lang].title, description: e[lang].short, itinerary: { "@type": "Place", name: e.place }, provider: { "@type": "Organization", name: config.brand, url: config.domain } }],
  }));

  // ACTIVITIES LIST
  add(r.acts, lang, "acts", layout({
    lang, title: t.actsPageTitle, desc: t.actsPageDesc, key: "acts", ogImage: "quad",
    schema: [{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: activities.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: config.domain + r.act(a.slug), name: a[lang].name })) }],
    body: `${pageHero("quad", t.actsKicker, t.actsTitle, t.actsText)}
<section class="section sand">
  <div class="wrap"><div class="grid-3">${activities.map(a => card(a, lang)).join("")}</div></div>
</section>
${t.extra?.acts || ""}
${cta(lang)}`,
  }));

  // ACTIVITY PAGES
  activities.forEach((a, idx) => {
    const d = a[lang];
    const related = [1, 2, 3].map(k => activities[(idx + k) % activities.length]);
    add(r.act(a.slug), lang, `act:${a.slug}`, layout({
      lang, title: d.title || fitTitle(d.name, [" | Merzouga — " + config.brand, " | Merzouga"]), desc: d.desc || `${d.short} ${t.actCtaText}`.slice(0, 160), key: `act:${a.slug}`, ogImage: a.photo,
      schema: [{ "@context": "https://schema.org", "@type": "TouristTrip", name: d.name, description: d.short, touristType: d.level, itinerary: { "@type": "Place", name: "Erg Chebbi, Merzouga, Morocco" }, provider: { "@type": "Organization", name: config.brand, url: config.domain } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t.nav.home, item: config.domain + r.home }, { "@type": "ListItem", position: 2, name: t.nav.acts, item: config.domain + r.acts }, { "@type": "ListItem", position: 3, name: d.name }] }],
      body: `${pageHero(a.photo, `<a href="${r.acts}">${t.nav.acts}</a> · ${t.placeName || "Merzouga"}`, d.name, d.short)}
<section class="section">
  <div class="wrap act-layout">
    <div class="act-main reveal">
      <div class="facts"><div>${icon("clock", 20)}<span>${t.duration}</span><b>${d.duration}</b></div><div>${icon("gauge", 20)}<span>${t.level}</span><b>${d.level}</b></div></div>
      ${d.body.map(p => `<p>${p}</p>`).join("")}
      <h2>${d.highlightsTitle || t.highlights}</h2>
      <ul class="checks">${d.highlights.map(h => `<li>${icon("check", 18)} ${h}</li>`).join("")}</ul>
      ${t.actInfo ? `<h2>${t.actInfoTitle}</h2><ul class="info-list">${t.actInfo.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
      ${a.gallery ? `<div class="gallery act-gal">${a.gallery.map((f, i) => `<a class="g-item" href="/images/${f}" target="_blank" rel="noopener"><img src="/images/${f}" alt="${esc(d.name)} ${i + 1}" loading="lazy" decoding="async"></a>`).join("")}</div>` : ""}
      ${relatedList(lang, relAct[a.slug])}
    </div>
    <aside class="book-box reveal">
      <span class="act-icon big">${icon(a.icon, 30)}</span>
      <h3>${t.actCta}</h3>
      <p>${t.actCtaText}</p>
      <a class="btn btn-gold full" href="${wa(lang, t.waBook + d.name)}" target="_blank" rel="noopener">${icon("wa", 20)} WhatsApp</a>
      <a class="btn btn-dark full" href="${r.contact}">${t.nav.contact}</a>
    </aside>
  </div>
</section>
<section class="section sand">
  <div class="wrap"><div class="head"><h2>${t.related}</h2></div><div class="grid-3">${related.map(x => card(x, lang)).join("")}</div></div>
</section>
${cta(lang)}`,
    }));
  });

  // TRANSFERS
  add(r.transfers, lang, "transfers", layout({
    lang, title: transfers[lang].pageTitle || `${transfers[lang].title} | ${config.brand}`, desc: transfers[lang].pageDesc || transfers[lang].text.slice(0, 158), key: "transfers", ogImage: "transfer",
    schema: [{ "@context": "https://schema.org", "@type": "Service", serviceType: "Airport transfer", name: transfers[lang].title, description: transfers[lang].text, areaServed: "Morocco", provider: { "@type": "Organization", name: config.brand, url: config.domain } }],
    body: `${pageHero("transfer", transfers[lang].kicker, transfers[lang].title, transfers[lang].text)}
${transferBlock(lang, true)}
${cta(lang)}`,
  }));

  // BLOG
  add(r.blog, lang, "blog", layout({
    lang, title: t.blogPageTitle, desc: t.blogPageDesc, key: "blog", ogImage: "camel",
    schema: [{ "@context": "https://schema.org", "@type": "Blog", name: t.blogTitle, url: config.domain + r.blog, blogPost: posts.map(p => ({ "@type": "BlogPosting", headline: p[lang].title, url: config.domain + r.post(p) })) }],
    body: `${pageHero("camel", t.blogKicker, t.blogTitle, t.blogText)}
<section class="section sand"><div class="wrap"><div class="grid-3">${posts.map(p => postCard(p, lang)).join("")}</div></div></section>
${t.extra?.blog || ""}
${cta(lang)}`,
  }));
  posts.forEach((p, i) => {
    if (p.long) return add(r.post(p), lang, `post:${p.slug}`, longPage(lang, p, { key: `post:${p.slug}`, url: r.post(p), articleType: "BlogPosting", crumbItems: [[t.nav.home, r.home], [t.blogLabel || "Blog", r.blog], [p[lang].title]] }));
    const d = p[lang];
    const others = posts.filter(x => x !== p).slice(0, 3);
    add(r.post(p), lang, `post:${p.slug}`, layout({
      lang, title: d.metaTitle || fitTitle(d.title, [" | " + config.brand]), desc: d.desc, key: `post:${p.slug}`, ogImage: p.photo,
      schema: [{ "@context": "https://schema.org", "@type": "BlogPosting", headline: d.title, description: d.desc, datePublished: p.date, dateModified: "2026-12-25", inLanguage: META[lang].hreflang, image: ogUrl(p.photo, lang), mainEntityOfPage: config.domain + r.post(p), author: { "@type": "Organization", name: config.brand }, publisher: { "@type": "Organization", name: config.brand, url: config.domain } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t.nav.home, item: config.domain + r.home }, { "@type": "ListItem", position: 2, name: t.blogLabel || "Blog", item: config.domain + r.blog }, { "@type": "ListItem", position: 3, name: d.title }] }],
      body: `${pageHero(p.photo, `<a href="${r.blog}">${t.blogLabel || "Blog"}</a> · ${t.placeName || "Merzouga"}`, d.title, d.intro)}
<section class="section"><article class="wrap narrow prose reveal">${d.body}
${relatedList(lang, p.rel)}
<div class="post-cta"><h3>${t.ctaTitle}</h3><p>${t.ctaText}</p><a class="btn btn-gold" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 20)} ${t.whatsapp}</a></div>
</article></section>
<section class="section sand"><div class="wrap"><div class="head"><h2>${t.blogLabel || "Blog"}</h2></div><div class="grid-3">${others.map(x => postCard(x, lang)).join("")}</div></div></section>`,
    }));
  });

  // CONTACT
  const f = t.form, pay = PAY[lang];
  add(r.contact, lang, "contact", layout({
    lang, title: t.contactPageTitle, desc: t.contactPageDesc, key: "contact", schema: [businessSchema(lang)],
    body: `${pageHero("camel3", t.heroKicker, t.contactTitle, t.contactText)}
<section class="section">
  <div class="wrap contact-grid">
    <form class="form reveal" name="booking-${lang}" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="${r.contact}?sent=1">
      <input type="hidden" name="form-name" value="booking-${lang}">
      <p hidden><label>Bot <input name="bot-field"></label></p>
      <div class="row"><label>${f.name}<input name="name" required autocomplete="name"></label><label>${f.email}<input type="email" name="email" required autocomplete="email"></label></div>
      <div class="row"><label>${f.phone}<input name="phone" autocomplete="tel"></label><label>${f.guests}<input type="number" min="1" name="guests"></label></div>
      <label>${f.dates}<input name="dates" placeholder="${esc(t.datesPh)}"></label>
      <fieldset><legend>${f.interest}</legend><div class="chips">${activities.map(a => `<label class="chip"><input type="checkbox" name="activities" value="${esc(a[lang].name)}"><span>${a[lang].name.split(" (")[0]}</span></label>`).join("")}${experiences.map(e => `<label class="chip"><input type="checkbox" name="activities" value="${esc(e[lang].nav)}"><span>${esc(e[lang].nav)}</span></label>`).join("")}</div></fieldset>
      <div class="row"><label>${pay.form}<select name="payment"><option value="">—</option>${pay.options.map(o => `<option>${esc(o)}</option>`).join("")}</select></label><label class="chip chip-guide"><input type="checkbox" name="russian-guide" value="yes"><span>${pay.guide}</span></label></div>
      <label>${f.message}<textarea name="message" rows="5"></textarea></label>
      <button class="btn btn-gold" type="submit">${f.send}</button>
      <p class="thanks" id="thanks" hidden>${f.thanks}</p>
    </form>
    <aside class="contact-side reveal">
      <a class="btn btn-gold full" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 20)} ${t.whatsapp}</a>
      ${t.telegram ? telegramBtn(t) : ""}
      <ul>
        <li><b>WhatsApp</b><a href="${wa(lang)}" target="_blank" rel="noopener">${config.whatsappDisplay}</a></li>
        <li><b>Email</b><a href="mailto:${config.email}">${config.email}</a></li>
        <li><b>${t.addressLabel}</b>${t.address || config.address}</li>
      </ul>
      <iframe title="${esc(t.mapTitle || "Merzouga map")}" loading="lazy" src="https://www.google.com/maps?q=Erg+Chebbi+Merzouga&z=11&output=embed"></iframe>
    </aside>
  </div>
</section>
${paymentBlock(lang)}
${t.guideTitle ? `<section class="section sand"><div class="wrap narrow reveal"><h2>${t.guideTitle}</h2><p>${t.guideText} <a href="${R[lang].guide}">${t.guideLink} →</a></p></div></section>` : ""}
<script>if(location.search.indexOf('sent=1')>-1){document.getElementById('thanks').hidden=false}</script>`,
  }));

  // COLABORACIONES CON BLOGGERS
  const cb = COLLAB[lang];
  const cbMail = `mailto:${config.email}?subject=${encodeURIComponent(cb.subject)}`;
  const cbWa = wa(lang, cb.waMsg);
  add(r.collab, lang, "collab", layout({
    lang, title: cb.metaTitle, desc: cb.metaDesc, key: "collab",
    body: `${pageHero("dunes", esc(cb.kicker), esc(cb.title), esc(cb.intro))}
<section class="section"><div class="wrap" style="max-width:820px">
${cb.sections.map(x => `<h2>${esc(x.h)}</h2><${x.ol ? "ol" : "ul"}>${x.items.map(y => `<li>${esc(y)}</li>`).join("")}</${x.ol ? "ol" : "ul"}>`).join("\n")}
<h2>${esc(cb.contactH)}</h2>
<p>${esc(cb.contact).replace("{email}", `<a href="${cbMail}">${config.email}</a>`).replace("{wa}", `<a href="${cbWa}" target="_blank" rel="noopener">${config.whatsappDisplay}</a>`)}</p>
<p><a class="btn btn-gold" href="${cbWa}" target="_blank" rel="noopener">${icon("wa", 20)} WhatsApp</a></p>
</div></section>`,
  }));

  // PRIVACY
  const pv = privacyText(privacyLang(lang), { site: "moroccoluxurytents.com", email: config.email });
  add(privacyPath(lang), lang, "privacy", layout({
    lang, title: `${pv.title} | ${config.brand}`, desc: pv.intro, key: "privacy",
    body: `<section class="section"><div class="wrap" style="max-width:820px">
<h1>${esc(pv.title)}</h1><p>${esc(pv.intro)}</p>
${pv.sections.map(x => `<h2>${esc(x.h)}</h2>${x.p.map(y => `<p>${esc(y)}</p>`).join("")}`).join("\n")}
<p><button type="button" class="btn btn-gold" data-cm-cookies>${esc(pv.cookiesBtn)}</button></p>
<p><small>${esc(pv.updated)}</small></p>
</div></section>`,
  }));

  // CONDICIONES Y CANCELACIÓN + QUIÉNES SOMOS
  const lg = legal(lang);
  const legalBody = (x, extra = "") => `<section class="section"><div class="wrap" style="max-width:820px">
<h1>${esc(x.title)}</h1><p>${esc(x.intro)}</p>
${x.sections.map(y => `<h2>${esc(y.h)}</h2>${y.p.map(z => `<p>${esc(z)}</p>`).join("")}`).join("\n")}
${extra}</div></section>`;
  add(R[lang].terms, lang, "terms", layout({
    lang, title: `${lg.terms.title} | ${config.brand}`, desc: lg.terms.intro, key: "terms",
    body: legalBody(lg.terms, `<p><small>${esc(lg.terms.updated)}</small></p>\n`),
  }));
  add(R[lang].about, lang, "about", layout({
    lang, title: `${lg.about.title} | ${config.brand}`, desc: lg.about.intro, key: "about",
    body: legalBody(lg.about, `<p><a class="btn btn-gold" href="${wa(lang)}" target="_blank" rel="noopener">${icon("wa", 20)} WhatsApp</a></p>\n<p><a href="${R[lang].terms}">${esc(lg.nav.terms)}</a></p>\n`),
  }));

  // PÁGINAS PROPIAS DEL IDIOMA (p. ej. "Сахара для туристов из России")
  for (const [k, pg] of Object.entries(EXTRA[lang] || {})) {
    add(pg.path, lang, `page:${k}`, layout({
      lang, title: pg.title, desc: pg.desc, key: `page:${k}`, ogImage: pg.photo,
      schema: [{ "@context": "https://schema.org", "@type": "Article", headline: pg.h1, description: pg.desc, inLanguage: META[lang].hreflang, mainEntityOfPage: config.domain + pg.path, author: { "@type": "Organization", name: config.brand }, publisher: { "@type": "Organization", name: config.brand, url: config.domain } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t.nav.home, item: config.domain + r.home }, { "@type": "ListItem", position: 2, name: pg.h1 }] }],
      body: `${pageHero(pg.photo, pg.kicker, pg.h1, pg.intro)}
<section class="section"><article class="wrap narrow prose reveal">
${pg.sections.map(x => `<h2>${x.h}</h2>${x.p.map(y => `<p>${y}</p>`).join("")}${x.items.length ? `<ul>${x.items.map(y => `<li>${y}</li>`).join("")}</ul>` : ""}${x.after ? `<p>${x.after}</p>` : ""}`).join("\n")}
</article></section>
${pg.payment ? paymentBlock(lang, " sand") : ""}
${cta(lang)}`,
    }));
  }
}

// ---------- escribir ----------
for (const [p, html] of pages) {
  const file = path.join(out, p, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
fs.copyFileSync(path.join(root, "src/styles.css"), path.join(out, "styles.css"));
fs.copyFileSync(path.join(root, "src/tracking.js"), path.join(out, "tracking.js"));
fs.mkdirSync(path.join(out, "images"), { recursive: true });
const imgSrc = path.join(root, "images");
if (fs.existsSync(imgSrc)) for (const f of fs.readdirSync(imgSrc)) if (/\.[a-z]+$/i.test(f)) fs.copyFileSync(path.join(imgSrc, f), path.join(out, "images", f));
writePhotos(out, LANGS);
fs.writeFileSync(path.join(out, "images/README.txt"), "Pon aquí tus fotos con estos nombres (JPG, ~1600 px de ancho):\n" + Object.values(photos).map(p => "- " + p.file).join("\n") + "\nSi una foto no existe, la web usa una de Unsplash y, si no carga, una foto real del campamento.\n");
fs.writeFileSync(path.join(out, "favicon.svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#1c140d"/><path d="M6 31 L20 9 L34 31 Z M20 9 V31 M14.5 31 L20 23 L25.5 31" fill="none" stroke="#c9a25a" stroke-width="2"/></svg>`);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${config.domain}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
// sitemap con las versiones de cada idioma (hreflang), como recomienda Google
const sitemapUrl = ([p, , lang, key]) => { const ls = langsFor(key); return `  <url>\n    <loc>${config.domain + p}</loc>\n    <lastmod>${today}</lastmod>\n${ls.map(l => `    <xhtml:link rel="alternate" hreflang="${META[l].hreflang}" href="${config.domain + pathFor(key, l)}"/>`).join("\n")}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${config.domain + pathFor(key, ls.includes("en") ? "en" : lang)}"/>\n  </url>`; };
fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map(sitemapUrl).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(out, "404.html"), layout({ lang: "en", title: "Page not found | " + config.brand, desc: "Page not found", key: "404", noindex: true, body: pageHero("dunes", "404", "Lost in the dunes?", `<a class="btn btn-gold" href="/">Home</a>`) }));

// ---------- llms.txt (resumen del sitio para asistentes de IA) ----------
const pageTitle = html => (html.match(/<title>([^<]*)<\/title>/) || [])[1]?.replace(/&amp;/g, "&").replace(/&quot;/g, '"') || "";
const pageDesc = html => (html.match(/<meta name="description" content="([^"]*)"/) || [])[1]?.replace(/&amp;/g, "&").replace(/&quot;/g, '"') || "";
const llmsMain = ["home", "camp", "exps", "acts", "transfers", "contact", "blog", "about", "terms"];
fs.writeFileSync(path.join(out, "llms.txt"), `# ${config.brand}

> Luxury desert camp in the Erg Chebbi dunes of Merzouga (Sahara, Morocco): private luxury tents with private bathrooms and air conditioning, quad, buggy, 4x4, enduro motorbike and camel activities, and private airport transfers (Errachidia, Ouarzazate, Marrakech, Fes, Casablanca). Trade name of STE CORAZON DE MARRUECOS SARL, Merzouga. Prices on request (tailor-made). Payment: bank transfer, card, Wise, PayPal, or cash in EUR or USD. Russian-speaking guide on request, subject to availability.

Contact: WhatsApp ${config.whatsappDisplay} · ${config.email}
Languages: ${LANGS.map(l => `${META[l].label} (${config.domain}${R[l].home})`).join(", ")}

${LANGS.map(l => `## ${META[l].label}

${pages.filter(([, , pl, k]) => pl === l && (llmsMain.includes(k) || k.startsWith("page:") || k.startsWith("exp:"))).map(([p, html]) => `- [${pageTitle(html)}](${config.domain + p}): ${pageDesc(html)}`).join("\n")}
${pages.filter(([, , pl, k]) => pl === l && k.startsWith("act:")).length ? `- ${T[l].nav.acts}: ${pages.filter(([, , pl, k]) => pl === l && k.startsWith("act:")).map(([p, html]) => `[${pageTitle(html).split(" | ")[0]}](${config.domain + p})`).join(", ")}` : ""}
- ${T[l].blogLabel || "Blog"}: ${pages.filter(([, , pl, k]) => pl === l && k.startsWith("post:")).map(([p, html]) => `[${pageTitle(html).split(" | ")[0]}](${config.domain + p})`).join(", ")}`).join("\n\n")}
`);

// ---------- IndexNow (Yandex, Bing…) ----------
// El archivo de clave se publica en la raíz (/<clave>.txt). Al publicar en Netlify, el plugin
// netlify/plugins/indexnow avisa a Yandex y Bing de las URLs nuevas o cambiadas (compara con indexnow.json).
if (config.indexNowKey) {
  fs.writeFileSync(path.join(out, `${config.indexNowKey}.txt`), config.indexNowKey);
  const hashes = Object.fromEntries(pages.map(([p, html]) => [config.domain + p, crypto.createHash("sha1").update(html.replace(/© \d{4}/, "")).digest("hex").slice(0, 16)]));
  fs.writeFileSync(path.join(out, "indexnow.json"), JSON.stringify({ key: config.indexNowKey, host: new URL(config.domain).host, urls: hashes }));
}
console.log("Pages:", pages.length);
