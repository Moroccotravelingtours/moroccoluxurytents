// Terms & cancellation, About us and company details (shared by tourdemarruecos, luxurymoroccopackages and moroccoluxurytents).
// legalText(lang, { brand, site, email, wa }) -> { nav, company, terms: { title, intro, updated, sections }, about: { title, intro, sections } }
// Every website is a trade name of STE CORAZON DE MARRUECOS SARL.

export const COMPANY = {
  name: 'STE CORAZON DE MARRUECOS SARL',
  street: 'Ksar El Khamlia',
  city: 'Merzouga',
  zip: '52202',
  region: 'Errachidia',
  country: 'MA',
  rc: '16757',
  ice: '003244926000017',
  if: '53680076',
};
const ID = `RC ${COMPANY.rc} Errachidia · ICE ${COMPANY.ice} · IF ${COMPANY.if}`;
const UPDATED = '2026-12-11';

const T = {
  es: ({ b, s, e, w }) => ({
    nav: { terms: 'Condiciones y cancelación', about: 'Quiénes somos' },
    company: `${b} es una marca de ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Marruecos · ${ID}`,
    terms: {
      title: 'Condiciones generales y política de cancelación',
      intro: `Estas condiciones se aplican a todos los viajes, estancias, actividades y traslados reservados con ${b} (${s}).`,
      updated: `Última actualización: ${UPDATED}`,
      sections: [
        { h: 'La empresa', p: [`${b} es una marca comercial de ${COMPANY.name}, empresa marroquí autorizada para el transporte turístico, con sede en Ksar El Khamlia, Merzouga 52202 (Errachidia, Marruecos). ${ID}.`, `Contacto: ${e} · WhatsApp ${w}.`] },
        { h: 'Reserva', p: ['La reserva queda confirmada cuando aceptas nuestro presupuesto por escrito y recibimos el depósito. El presupuesto indica el itinerario, los servicios incluidos y no incluidos, la categoría de alojamiento y el precio total.', 'No reservamos ningún hotel antes de recibir el depósito. Si el hotel elegido ya no tiene disponibilidad, te proponemos otro de la misma categoría.'] },
        { h: 'Precios y pago', p: ['Los precios se indican en euros (EUR) o en dólares (USD). Para confirmar la reserva se paga un depósito del 30 % del precio del viaje, o el importe indicado en el presupuesto, por PayPal, Wise o transferencia bancaria.', 'El resto se paga en efectivo (en euros) el primer día del viaje. El pago con tarjeta bancaria tiene un recargo del 5 %; por transferencia bancaria o Wise no hay recargo.', 'Salvo que el presupuesto diga lo contrario, los precios no incluyen vuelos internacionales, seguro de viaje ni propinas.'] },
        { h: 'Política de cancelación', p: ['El depósito no es reembolsable.', 'Si cancelas 10 días o más antes del inicio del viaje, no tienes que pagar nada más.', 'Si cancelas entre 9 y 5 días antes, se cobran además los gastos ya pagados a hoteles y proveedores que no se puedan recuperar.', 'Si cancelas 4 días o menos antes del inicio, o si no te presentas, se debe el importe total del viaje.', 'Comunica cualquier cancelación por escrito (email o WhatsApp). Te recomendamos contratar un seguro de viaje con cobertura de cancelación.'] },
        { h: 'Cambios durante el viaje', p: ['Puedes pedir cambios en el itinerario; los aceptamos según disponibilidad y pueden modificar el precio. El transporte se hace en 4x4 o minivan según disponibilidad, y siempre en 4x4 en el desierto. Por seguridad, meteorología o estado de las carreteras, el conductor puede adaptar la ruta o los horarios.'] },
        { h: 'Documentos y visados', p: ['Cada viajero es responsable de tener un pasaporte válido y, si su nacionalidad lo exige, el visado de entrada en Marruecos. Una vez confirmado el viaje, enviamos el itinerario y los documentos de la agencia para la solicitud del visado, pero no podemos garantizar que se conceda.'] },
        { h: 'Responsabilidad y fuerza mayor', p: ['Nos comprometemos a prestar con cuidado los servicios descritos en el presupuesto. No somos responsables de vuelos, trenes o ferris no incluidos, ni de los objetos personales. Tampoco de retrasos, cambios o cancelaciones causados por hechos ajenos a nuestro control (meteorología extrema, catástrofes naturales, huelgas, cierres de carreteras, epidemias o decisiones de las autoridades); en esos casos te proponemos alternativas siempre que sea posible.'] },
        { h: 'Ley aplicable', p: ['Estas condiciones se rigen por la ley del Reino de Marruecos. Cualquier desacuerdo se intentará resolver primero de forma amistosa; si no es posible, serán competentes los tribunales de Errachidia (Marruecos).'] },
      ],
    },
    about: {
      title: 'Quiénes somos',
      intro: `${b} es una marca de ${COMPANY.name}, una agencia local con sede en Merzouga, a las puertas del desierto del Sahara.`,
      sections: [
        { h: 'Nuestra agencia', p: ['Llevamos 12 años organizando viajes privados por Marruecos: circuitos desde todos los aeropuertos del país, noches en el desierto de Merzouga, actividades de aventura, viajes de lujo y bodas. Trabajamos con conductores de nuestra zona y con guías locales en ciudades como Fez y Marrakech.'] },
        { h: 'Cómo trabajamos', p: ['Nos escribes por WhatsApp o email, te enviamos un presupuesto por escrito con el itinerario y el precio total, y confirmas con un depósito. Sin intermediarios: hablas directamente con nuestro equipo antes y durante el viaje.'] },
        { h: 'Datos de la empresa', p: [`Razón social: ${COMPANY.name}`, 'Domicilio: Ksar El Khamlia, Merzouga 52202, Errachidia, Marruecos', `Registro de comercio: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Actividad: transporte turístico', `Email: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  en: ({ b, s, e, w }) => ({
    nav: { terms: 'Terms and cancellation', about: 'About us' },
    company: `${b} is a trade name of ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Morocco · ${ID}`,
    terms: {
      title: 'Terms and conditions and cancellation policy',
      intro: `These terms apply to all tours, stays, activities and transfers booked with ${b} (${s}).`,
      updated: `Last updated: ${UPDATED}`,
      sections: [
        { h: 'The company', p: [`${b} is a trade name of ${COMPANY.name}, a Moroccan company licensed for tourist transport, based at Ksar El Khamlia, Merzouga 52202 (Errachidia, Morocco). ${ID}.`, `Contact: ${e} · WhatsApp ${w}.`] },
        { h: 'Booking', p: ['A booking is confirmed when you accept our written quote and we receive your deposit. The quote shows the itinerary, the services included and excluded, the accommodation category and the total price.', 'We do not book any hotel before we receive the deposit. If the chosen hotel is no longer available, we offer another one of the same category.'] },
        { h: 'Prices and payment', p: ['Prices are shown in euros (EUR) or US dollars (USD). To confirm, you pay a deposit of 30% of the trip price, or the amount stated in the quote, by PayPal, Wise or bank transfer.', 'The balance is paid in cash (in euros) on the first day of the trip. Card payments carry a 5% surcharge; bank transfer or Wise has no surcharge.', 'Unless the quote says otherwise, prices do not include international flights, travel insurance or tips.'] },
        { h: 'Cancellation policy', p: ['The deposit is non-refundable.', 'If you cancel 10 days or more before the start of the trip, you pay nothing more.', 'If you cancel between 9 and 5 days before, any costs already paid to hotels and suppliers that cannot be recovered are also charged.', 'If you cancel 4 days or less before the start, or do not show up, the full price of the trip is due.', 'Please send any cancellation in writing (email or WhatsApp). We recommend travel insurance that covers cancellation.'] },
        { h: 'Changes during the trip', p: ['You may ask to change the itinerary; we accept changes subject to availability and they may change the price. Transport is by 4x4 or minivan depending on availability, and always by 4x4 in the desert. For safety, weather or road conditions, the driver may adapt the route or timing.'] },
        { h: 'Documents and visas', p: ['Each traveller is responsible for a valid passport and, if their nationality requires it, a visa to enter Morocco. Once the trip is confirmed, we send the itinerary and the agency documents for the visa application, but we cannot guarantee that the visa will be granted.'] },
        { h: 'Liability and force majeure', p: ['We provide the services described in the quote with care. We are not responsible for flights, trains or ferries not included, or for personal belongings, nor for delays, changes or cancellations caused by events outside our control (extreme weather, natural disasters, strikes, road closures, epidemics or government decisions). In such cases we propose alternatives wherever possible.'] },
        { h: 'Applicable law', p: ['These terms are governed by the law of the Kingdom of Morocco. Any disagreement will first be settled amicably where possible; otherwise the courts of Errachidia (Morocco) have jurisdiction.'] },
      ],
    },
    about: {
      title: 'About us',
      intro: `${b} is a trade name of ${COMPANY.name}, a local agency based in Merzouga, at the gateway to the Sahara Desert.`,
      sections: [
        { h: 'Our agency', p: ['For 12 years we have organised private trips across Morocco: tours from every airport in the country, nights in the Merzouga desert, adventure activities, luxury travel and weddings. We work with drivers from our region and with local guides in cities such as Fez and Marrakech.'] },
        { h: 'How we work', p: ['You write to us by WhatsApp or email, we send you a written quote with the itinerary and the total price, and you confirm with a deposit. No middlemen: you talk directly to our team before and during your trip.'] },
        { h: 'Company details', p: [`Company name: ${COMPANY.name}`, 'Registered address: Ksar El Khamlia, Merzouga 52202, Errachidia, Morocco', `Trade register: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Activity: tourist transport', `Email: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  fr: ({ b, s, e, w }) => ({
    nav: { terms: 'Conditions et annulation', about: 'Qui sommes-nous' },
    company: `${b} est une marque de ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Maroc · ${ID}`,
    terms: {
      title: 'Conditions générales et politique d’annulation',
      intro: `Ces conditions s’appliquent à tous les voyages, séjours, activités et transferts réservés auprès de ${b} (${s}).`,
      updated: `Dernière mise à jour : ${UPDATED}`,
      sections: [
        { h: 'La société', p: [`${b} est un nom commercial de ${COMPANY.name}, société marocaine autorisée pour le transport touristique, dont le siège est à Ksar El Khamlia, Merzouga 52202 (Errachidia, Maroc). ${ID}.`, `Contact : ${e} · WhatsApp ${w}.`] },
        { h: 'Réservation', p: ['La réservation est confirmée lorsque vous acceptez notre devis écrit et que nous recevons l’acompte. Le devis précise l’itinéraire, les services inclus et non inclus, la catégorie d’hébergement et le prix total.', 'Nous ne réservons aucun hôtel avant de recevoir l’acompte. Si l’hôtel choisi n’est plus disponible, nous vous en proposons un autre de même catégorie.'] },
        { h: 'Prix et paiement', p: ['Les prix sont indiqués en euros (EUR) ou en dollars (USD). Pour confirmer, vous versez un acompte de 30 % du prix du voyage, ou le montant indiqué dans le devis, par PayPal, Wise ou virement bancaire.', 'Le solde se paie en espèces (en euros) le premier jour du voyage. Le paiement par carte bancaire entraîne un supplément de 5 % ; par virement bancaire ou Wise, aucun supplément.', 'Sauf mention contraire dans le devis, les prix n’incluent pas les vols internationaux, l’assurance voyage ni les pourboires.'] },
        { h: 'Politique d’annulation', p: ['L’acompte n’est pas remboursable.', 'Si vous annulez 10 jours ou plus avant le début du voyage, vous n’avez rien d’autre à payer.', 'Si vous annulez entre 9 et 5 jours avant, les frais déjà payés aux hôtels et prestataires qui ne peuvent pas être récupérés sont également facturés.', 'Si vous annulez 4 jours ou moins avant le début, ou en cas de non-présentation, le prix total du voyage est dû.', 'Merci de nous signaler toute annulation par écrit (email ou WhatsApp). Nous vous recommandons une assurance voyage couvrant l’annulation.'] },
        { h: 'Modifications pendant le voyage', p: ['Vous pouvez demander à modifier l’itinéraire ; nous acceptons selon les disponibilités et le prix peut changer. Le transport se fait en 4x4 ou en minivan selon les disponibilités, et toujours en 4x4 dans le désert. Pour des raisons de sécurité, de météo ou d’état des routes, le chauffeur peut adapter l’itinéraire ou les horaires.'] },
        { h: 'Documents et visas', p: ['Chaque voyageur doit disposer d’un passeport valide et, si sa nationalité l’exige, d’un visa pour entrer au Maroc. Une fois le voyage confirmé, nous envoyons l’itinéraire et les documents de l’agence pour la demande de visa, sans pouvoir garantir son obtention.'] },
        { h: 'Responsabilité et force majeure', p: ['Nous fournissons avec soin les services décrits dans le devis. Nous ne sommes pas responsables des vols, trains ou ferries non inclus, ni des effets personnels, ni des retards, modifications ou annulations dus à des événements indépendants de notre volonté (météo extrême, catastrophes naturelles, grèves, routes fermées, épidémies ou décisions des autorités). Dans ces cas, nous proposons des solutions de remplacement dans la mesure du possible.'] },
        { h: 'Droit applicable', p: ['Ces conditions sont régies par le droit du Royaume du Maroc. Tout désaccord sera d’abord réglé à l’amiable si possible ; à défaut, les tribunaux d’Errachidia (Maroc) sont compétents.'] },
      ],
    },
    about: {
      title: 'Qui sommes-nous',
      intro: `${b} est une marque de ${COMPANY.name}, une agence locale basée à Merzouga, aux portes du désert du Sahara.`,
      sections: [
        { h: 'Notre agence', p: ['Depuis 12 ans, nous organisons des voyages privés dans tout le Maroc : circuits au départ de tous les aéroports du pays, nuits dans le désert de Merzouga, activités d’aventure, voyages de luxe et mariages. Nous travaillons avec des chauffeurs de notre région et des guides locaux dans des villes comme Fès et Marrakech.'] },
        { h: 'Comment nous travaillons', p: ['Vous nous écrivez par WhatsApp ou email, nous vous envoyons un devis écrit avec l’itinéraire et le prix total, et vous confirmez avec un acompte. Sans intermédiaire : vous parlez directement avec notre équipe avant et pendant votre voyage.'] },
        { h: 'Informations sur la société', p: [`Raison sociale : ${COMPANY.name}`, 'Siège : Ksar El Khamlia, Merzouga 52202, Errachidia, Maroc', `Registre du commerce : RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Activité : transport touristique', `Email : ${e} · WhatsApp : ${w}`] },
      ],
    },
  }),

  de: ({ b, s, e, w }) => ({
    nav: { terms: 'AGB und Stornierung', about: 'Über uns' },
    company: `${b} ist eine Marke der ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Marokko · ${ID}`,
    terms: {
      title: 'Allgemeine Geschäftsbedingungen und Stornobedingungen',
      intro: `Diese Bedingungen gelten für alle Reisen, Aufenthalte, Aktivitäten und Transfers, die bei ${b} (${s}) gebucht werden.`,
      updated: `Letzte Aktualisierung: ${UPDATED}`,
      sections: [
        { h: 'Das Unternehmen', p: [`${b} ist ein Handelsname der ${COMPANY.name}, eines marokkanischen Unternehmens mit Zulassung für touristische Beförderung, Sitz: Ksar El Khamlia, Merzouga 52202 (Errachidia, Marokko). ${ID}.`, `Kontakt: ${e} · WhatsApp ${w}.`] },
        { h: 'Buchung', p: ['Die Buchung ist bestätigt, sobald Sie unser schriftliches Angebot annehmen und wir die Anzahlung erhalten. Das Angebot nennt die Reiseroute, die enthaltenen und nicht enthaltenen Leistungen, die Unterkunftskategorie und den Gesamtpreis.', 'Wir buchen kein Hotel, bevor die Anzahlung eingegangen ist. Ist das gewählte Hotel nicht mehr verfügbar, schlagen wir ein anderes derselben Kategorie vor.'] },
        { h: 'Preise und Zahlung', p: ['Die Preise werden in Euro (EUR) oder US-Dollar (USD) angegeben. Zur Bestätigung zahlen Sie eine Anzahlung von 30 % des Reisepreises oder den im Angebot genannten Betrag per PayPal, Wise oder Banküberweisung.', 'Der Restbetrag wird am ersten Reisetag in bar (in Euro) bezahlt. Bei Kartenzahlung fällt ein Aufschlag von 5 % an; per Banküberweisung oder Wise ohne Aufschlag.', 'Sofern im Angebot nicht anders angegeben, sind internationale Flüge, Reiseversicherung und Trinkgelder nicht enthalten.'] },
        { h: 'Stornobedingungen', p: ['Die Anzahlung wird nicht erstattet.', 'Bei Stornierung 10 Tage oder mehr vor Reisebeginn zahlen Sie nichts weiter.', 'Bei Stornierung zwischen 9 und 5 Tagen vorher werden zusätzlich die bereits an Hotels und Dienstleister gezahlten Kosten berechnet, die nicht zurückerstattet werden können.', 'Bei Stornierung 4 Tage oder weniger vor Reisebeginn oder bei Nichterscheinen ist der volle Reisepreis fällig.', 'Bitte teilen Sie jede Stornierung schriftlich mit (E-Mail oder WhatsApp). Wir empfehlen eine Reiseversicherung mit Reiserücktrittsschutz.'] },
        { h: 'Änderungen während der Reise', p: ['Sie können Änderungen der Route wünschen; wir nehmen sie je nach Verfügbarkeit an, der Preis kann sich ändern. Die Fahrten erfolgen je nach Verfügbarkeit im 4x4 oder Minivan, in der Wüste immer im 4x4. Aus Sicherheitsgründen, wegen Wetter oder Straßenzustand kann der Fahrer Route oder Zeiten anpassen.'] },
        { h: 'Dokumente und Visa', p: ['Jeder Reisende ist für einen gültigen Reisepass und, falls für seine Staatsangehörigkeit erforderlich, ein Visum für Marokko verantwortlich. Nach Bestätigung der Reise senden wir die Reiseroute und die Unterlagen der Agentur für den Visumantrag, können die Erteilung jedoch nicht garantieren.'] },
        { h: 'Haftung und höhere Gewalt', p: ['Wir erbringen die im Angebot beschriebenen Leistungen mit Sorgfalt. Wir haften nicht für nicht enthaltene Flüge, Züge oder Fähren, für persönliche Gegenstände oder für Verspätungen, Änderungen oder Absagen durch Ereignisse außerhalb unserer Kontrolle (Extremwetter, Naturkatastrophen, Streiks, Straßensperrungen, Epidemien oder behördliche Entscheidungen). In solchen Fällen schlagen wir nach Möglichkeit Alternativen vor.'] },
        { h: 'Anwendbares Recht', p: ['Diese Bedingungen unterliegen dem Recht des Königreichs Marokko. Meinungsverschiedenheiten werden zunächst nach Möglichkeit gütlich beigelegt; andernfalls sind die Gerichte von Errachidia (Marokko) zuständig.'] },
      ],
    },
    about: {
      title: 'Über uns',
      intro: `${b} ist eine Marke der ${COMPANY.name}, einer lokalen Agentur mit Sitz in Merzouga, am Tor zur Sahara.`,
      sections: [
        { h: 'Unsere Agentur', p: ['Seit 12 Jahren organisieren wir Privatreisen in ganz Marokko: Rundreisen ab allen Flughäfen des Landes, Nächte in der Wüste von Merzouga, Abenteueraktivitäten, Luxusreisen und Hochzeiten. Wir arbeiten mit Fahrern aus unserer Region und mit lokalen Guides in Städten wie Fès und Marrakesch.'] },
        { h: 'So arbeiten wir', p: ['Sie schreiben uns per WhatsApp oder E-Mail, wir senden Ihnen ein schriftliches Angebot mit Reiseroute und Gesamtpreis, und Sie bestätigen mit einer Anzahlung. Ohne Zwischenhändler: Sie sprechen vor und während der Reise direkt mit unserem Team.'] },
        { h: 'Unternehmensangaben', p: [`Firma: ${COMPANY.name}`, 'Sitz: Ksar El Khamlia, Merzouga 52202, Errachidia, Marokko', `Handelsregister: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Tätigkeit: touristische Beförderung', `E-Mail: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  it: ({ b, s, e, w }) => ({
    nav: { terms: 'Condizioni e cancellazione', about: 'Chi siamo' },
    company: `${b} è un marchio di ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Marocco · ${ID}`,
    terms: {
      title: 'Condizioni generali e politica di cancellazione',
      intro: `Queste condizioni si applicano a tutti i viaggi, soggiorni, attività e trasferimenti prenotati con ${b} (${s}).`,
      updated: `Ultimo aggiornamento: ${UPDATED}`,
      sections: [
        { h: 'La società', p: [`${b} è un marchio commerciale di ${COMPANY.name}, società marocchina autorizzata al trasporto turistico, con sede a Ksar El Khamlia, Merzouga 52202 (Errachidia, Marocco). ${ID}.`, `Contatti: ${e} · WhatsApp ${w}.`] },
        { h: 'Prenotazione', p: ['La prenotazione è confermata quando accetti il nostro preventivo scritto e riceviamo l’acconto. Il preventivo indica l’itinerario, i servizi inclusi e non inclusi, la categoria degli alloggi e il prezzo totale.', 'Non prenotiamo nessun hotel prima di ricevere l’acconto. Se l’hotel scelto non è più disponibile, ti proponiamo un altro hotel della stessa categoria.'] },
        { h: 'Prezzi e pagamento', p: ['I prezzi sono indicati in euro (EUR) o dollari (USD). Per confermare si versa un acconto del 30 % del prezzo del viaggio, o l’importo indicato nel preventivo, con PayPal, Wise o bonifico bancario.', 'Il saldo si paga in contanti (in euro) il primo giorno del viaggio. Il pagamento con carta ha un supplemento del 5 %; con bonifico o Wise nessun supplemento.', 'Salvo diversa indicazione nel preventivo, i prezzi non includono voli internazionali, assicurazione di viaggio e mance.'] },
        { h: 'Politica di cancellazione', p: ['L’acconto non è rimborsabile.', 'Se annulli 10 giorni o più prima dell’inizio del viaggio, non devi pagare nient’altro.', 'Se annulli tra 9 e 5 giorni prima, si addebitano anche le spese già pagate a hotel e fornitori che non si possono recuperare.', 'Se annulli 4 giorni o meno prima dell’inizio, o in caso di mancata presentazione, è dovuto l’intero prezzo del viaggio.', 'Comunica ogni cancellazione per iscritto (email o WhatsApp). Ti consigliamo un’assicurazione di viaggio che copra l’annullamento.'] },
        { h: 'Modifiche durante il viaggio', p: ['Puoi chiedere di modificare l’itinerario; accettiamo le modifiche secondo disponibilità e il prezzo può cambiare. Il trasporto è in 4x4 o minivan secondo disponibilità, sempre in 4x4 nel deserto. Per sicurezza, meteo o condizioni delle strade, l’autista può adattare il percorso o gli orari.'] },
        { h: 'Documenti e visti', p: ['Ogni viaggiatore è responsabile di avere un passaporto valido e, se la sua nazionalità lo richiede, il visto d’ingresso in Marocco. Una volta confermato il viaggio, inviamo l’itinerario e i documenti dell’agenzia per la richiesta del visto, ma non possiamo garantirne il rilascio.'] },
        { h: 'Responsabilità e forza maggiore', p: ['Forniamo con cura i servizi descritti nel preventivo. Non siamo responsabili di voli, treni o traghetti non inclusi, degli oggetti personali, né di ritardi, modifiche o cancellazioni causati da eventi fuori dal nostro controllo (meteo estremo, calamità naturali, scioperi, strade chiuse, epidemie o decisioni delle autorità). In questi casi proponiamo alternative quando possibile.'] },
        { h: 'Legge applicabile', p: ['Queste condizioni sono regolate dalla legge del Regno del Marocco. Ogni disaccordo sarà risolto prima in via amichevole, se possibile; altrimenti sono competenti i tribunali di Errachidia (Marocco).'] },
      ],
    },
    about: {
      title: 'Chi siamo',
      intro: `${b} è un marchio di ${COMPANY.name}, un’agenzia locale con sede a Merzouga, alle porte del deserto del Sahara.`,
      sections: [
        { h: 'La nostra agenzia', p: ['Da 12 anni organizziamo viaggi privati in tutto il Marocco: tour da tutti gli aeroporti del paese, notti nel deserto di Merzouga, attività d’avventura, viaggi di lusso e matrimoni. Lavoriamo con autisti della nostra zona e con guide locali in città come Fes e Marrakech.'] },
        { h: 'Come lavoriamo', p: ['Ci scrivi su WhatsApp o via email, ti inviamo un preventivo scritto con l’itinerario e il prezzo totale, e confermi con un acconto. Senza intermediari: parli direttamente con il nostro team prima e durante il viaggio.'] },
        { h: 'Dati della società', p: [`Ragione sociale: ${COMPANY.name}`, 'Sede: Ksar El Khamlia, Merzouga 52202, Errachidia, Marocco', `Registro di commercio: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Attività: trasporto turistico', `Email: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  nl: ({ b, s, e, w }) => ({
    nav: { terms: 'Voorwaarden en annulering', about: 'Over ons' },
    company: `${b} is een merk van ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Marokko · ${ID}`,
    terms: {
      title: 'Algemene voorwaarden en annuleringsbeleid',
      intro: `Deze voorwaarden gelden voor alle reizen, verblijven, activiteiten en transfers die bij ${b} (${s}) worden geboekt.`,
      updated: `Laatst bijgewerkt: ${UPDATED}`,
      sections: [
        { h: 'Het bedrijf', p: [`${b} is een handelsnaam van ${COMPANY.name}, een Marokkaans bedrijf met vergunning voor toeristisch vervoer, gevestigd in Ksar El Khamlia, Merzouga 52202 (Errachidia, Marokko). ${ID}.`, `Contact: ${e} · WhatsApp ${w}.`] },
        { h: 'Boeking', p: ['De boeking is bevestigd zodra u onze schriftelijke offerte aanvaardt en wij de aanbetaling ontvangen. De offerte vermeldt de reisroute, de inbegrepen en niet-inbegrepen diensten, de categorie van de accommodatie en de totaalprijs.', 'Wij boeken geen enkel hotel voordat de aanbetaling binnen is. Is het gekozen hotel niet meer beschikbaar, dan stellen wij een ander hotel van dezelfde categorie voor.'] },
        { h: 'Prijzen en betaling', p: ['Prijzen worden vermeld in euro (EUR) of US-dollar (USD). Ter bevestiging betaalt u een aanbetaling van 30% van de reissom, of het bedrag in de offerte, via PayPal, Wise of bankoverschrijving.', 'Het restant wordt op de eerste reisdag contant (in euro) betaald. Betalen met een bankkaart kost 5% toeslag; per bankoverschrijving of Wise geen toeslag.', 'Tenzij de offerte anders vermeldt, zijn internationale vluchten, reisverzekering en fooien niet inbegrepen.'] },
        { h: 'Annuleringsbeleid', p: ['De aanbetaling wordt niet terugbetaald.', 'Annuleert u 10 dagen of meer voor vertrek, dan betaalt u niets meer.', 'Annuleert u tussen 9 en 5 dagen voor vertrek, dan worden ook de reeds aan hotels en leveranciers betaalde kosten die niet terug te krijgen zijn in rekening gebracht.', 'Annuleert u 4 dagen of minder voor vertrek, of komt u niet opdagen, dan is de volledige reissom verschuldigd.', 'Meld elke annulering schriftelijk (e-mail of WhatsApp). Wij raden een reisverzekering met annuleringsdekking aan.'] },
        { h: 'Wijzigingen tijdens de reis', p: ['U kunt vragen de route te wijzigen; wij accepteren dit naargelang beschikbaarheid en de prijs kan veranderen. Het vervoer gebeurt per 4x4 of minivan naargelang beschikbaarheid, in de woestijn altijd per 4x4. Om veiligheidsredenen, wegens het weer of de staat van de wegen kan de chauffeur route of tijden aanpassen.'] },
        { h: 'Documenten en visa', p: ['Elke reiziger is zelf verantwoordelijk voor een geldig paspoort en, als zijn nationaliteit dat vereist, een visum voor Marokko. Na bevestiging van de reis sturen wij de reisroute en de documenten van het agentschap voor de visumaanvraag, maar wij kunnen niet garanderen dat het visum wordt verleend.'] },
        { h: 'Aansprakelijkheid en overmacht', p: ['Wij leveren de diensten uit de offerte met zorg. Wij zijn niet aansprakelijk voor niet-inbegrepen vluchten, treinen of veerboten, voor persoonlijke bezittingen, of voor vertragingen, wijzigingen of annuleringen door gebeurtenissen buiten onze controle (extreem weer, natuurrampen, stakingen, afgesloten wegen, epidemieën of beslissingen van de overheid). In zulke gevallen stellen wij waar mogelijk alternatieven voor.'] },
        { h: 'Toepasselijk recht', p: ['Op deze voorwaarden is het recht van het Koninkrijk Marokko van toepassing. Geschillen worden eerst zo mogelijk in der minne geregeld; anders is de rechtbank van Errachidia (Marokko) bevoegd.'] },
      ],
    },
    about: {
      title: 'Over ons',
      intro: `${b} is een merk van ${COMPANY.name}, een lokaal reisbureau gevestigd in Merzouga, aan de poort van de Sahara.`,
      sections: [
        { h: 'Ons agentschap', p: ['Al 12 jaar organiseren wij privéreizen door heel Marokko: rondreizen vanaf alle luchthavens van het land, nachten in de woestijn van Merzouga, avontuurlijke activiteiten, luxereizen en bruiloften. Wij werken met chauffeurs uit onze regio en lokale gidsen in steden als Fez en Marrakech.'] },
        { h: 'Hoe wij werken', p: ['U schrijft ons via WhatsApp of e-mail, wij sturen u een schriftelijke offerte met de route en de totaalprijs, en u bevestigt met een aanbetaling. Zonder tussenpersonen: u spreekt voor en tijdens de reis rechtstreeks met ons team.'] },
        { h: 'Bedrijfsgegevens', p: [`Bedrijfsnaam: ${COMPANY.name}`, 'Adres: Ksar El Khamlia, Merzouga 52202, Errachidia, Marokko', `Handelsregister: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Activiteit: toeristisch vervoer', `E-mail: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  pt: ({ b, s, e, w }) => ({
    nav: { terms: 'Termos e cancelamento', about: 'Quem somos' },
    company: `${b} é uma marca da ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Marrocos · ${ID}`,
    terms: {
      title: 'Termos e condições e política de cancelamento',
      intro: `Estes termos se aplicam a todas as viagens, estadias, atividades e traslados reservados com ${b} (${s}).`,
      updated: `Última atualização: ${UPDATED}`,
      sections: [
        { h: 'A empresa', p: [`${b} é um nome comercial da ${COMPANY.name}, empresa marroquina autorizada para transporte turístico, com sede em Ksar El Khamlia, Merzouga 52202 (Errachidia, Marrocos). ${ID}.`, `Contato: ${e} · WhatsApp ${w}.`] },
        { h: 'Reserva', p: ['A reserva é confirmada quando você aceita nosso orçamento por escrito e recebemos o sinal. O orçamento indica o roteiro, os serviços incluídos e não incluídos, a categoria de hospedagem e o preço total.', 'Não reservamos nenhum hotel antes de receber o sinal. Se o hotel escolhido não estiver mais disponível, propomos outro da mesma categoria.'] },
        { h: 'Preços e pagamento', p: ['Os preços são indicados em euros (EUR) ou dólares (USD). Para confirmar, paga-se um sinal de 30% do preço da viagem, ou o valor indicado no orçamento, por PayPal, Wise ou transferência bancária.', 'O restante é pago em dinheiro (em euros) no primeiro dia da viagem. O pagamento com cartão tem acréscimo de 5%; por transferência bancária ou Wise não há acréscimo.', 'Salvo indicação contrária no orçamento, os preços não incluem voos internacionais, seguro viagem nem gorjetas.'] },
        { h: 'Política de cancelamento', p: ['O sinal não é reembolsável.', 'Se você cancelar 10 dias ou mais antes do início da viagem, não paga mais nada.', 'Se cancelar entre 9 e 5 dias antes, são cobrados também os custos já pagos a hotéis e fornecedores que não possam ser recuperados.', 'Se cancelar 4 dias ou menos antes do início, ou não comparecer, é devido o valor total da viagem.', 'Comunique qualquer cancelamento por escrito (email ou WhatsApp). Recomendamos um seguro viagem com cobertura de cancelamento.'] },
        { h: 'Mudanças durante a viagem', p: ['Você pode pedir mudanças no roteiro; aceitamos conforme a disponibilidade e o preço pode mudar. O transporte é feito em 4x4 ou minivan conforme a disponibilidade, e sempre em 4x4 no deserto. Por segurança, clima ou condições das estradas, o motorista pode adaptar a rota ou os horários.'] },
        { h: 'Documentos e vistos', p: ['Cada viajante é responsável por ter passaporte válido e, se sua nacionalidade exigir, visto de entrada no Marrocos. Depois de confirmada a viagem, enviamos o roteiro e os documentos da agência para o pedido de visto, mas não podemos garantir que seja concedido.'] },
        { h: 'Responsabilidade e força maior', p: ['Prestamos com cuidado os serviços descritos no orçamento. Não somos responsáveis por voos, trens ou balsas não incluídos, por objetos pessoais, nem por atrasos, mudanças ou cancelamentos causados por fatos fora do nosso controle (clima extremo, desastres naturais, greves, estradas fechadas, epidemias ou decisões das autoridades). Nesses casos, propomos alternativas sempre que possível.'] },
        { h: 'Lei aplicável', p: ['Estes termos são regidos pela lei do Reino do Marrocos. Qualquer divergência será resolvida primeiro de forma amigável, se possível; caso contrário, são competentes os tribunais de Errachidia (Marrocos).'] },
      ],
    },
    about: {
      title: 'Quem somos',
      intro: `${b} é uma marca da ${COMPANY.name}, uma agência local com sede em Merzouga, na porta do deserto do Saara.`,
      sections: [
        { h: 'Nossa agência', p: ['Há 12 anos organizamos viagens privadas por todo o Marrocos: roteiros saindo de todos os aeroportos do país, noites no deserto de Merzouga, atividades de aventura, viagens de luxo e casamentos. Trabalhamos com motoristas da nossa região e guias locais em cidades como Fez e Marrakech.'] },
        { h: 'Como trabalhamos', p: ['Você nos escreve por WhatsApp ou email, enviamos um orçamento por escrito com o roteiro e o preço total, e você confirma com um sinal. Sem intermediários: você fala diretamente com nossa equipe antes e durante a viagem.'] },
        { h: 'Dados da empresa', p: [`Razão social: ${COMPANY.name}`, 'Sede: Ksar El Khamlia, Merzouga 52202, Errachidia, Marrocos', `Registro comercial: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Atividade: transporte turístico', `Email: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  pl: ({ b, s, e, w }) => ({
    nav: { terms: 'Warunki i anulowanie', about: 'O nas' },
    company: `${b} to marka ${COMPANY.name} · Ksar El Khamlia, Merzouga 52202, Errachidia, Maroko · ${ID}`,
    terms: {
      title: 'Ogólne warunki i zasady anulowania',
      intro: `Niniejsze warunki dotyczą wszystkich podróży, pobytów, aktywności i transferów zarezerwowanych w ${b} (${s}).`,
      updated: `Ostatnia aktualizacja: ${UPDATED}`,
      sections: [
        { h: 'Firma', p: [`${b} to nazwa handlowa ${COMPANY.name}, marokańskiej spółki z licencją na przewozy turystyczne, z siedzibą w Ksar El Khamlia, Merzouga 52202 (Errachidia, Maroko). ${ID}.`, `Kontakt: ${e} · WhatsApp ${w}.`] },
        { h: 'Rezerwacja', p: ['Rezerwacja jest potwierdzona, gdy zaakceptujesz naszą pisemną ofertę i otrzymamy zaliczkę. Oferta określa trasę, usługi wliczone i niewliczone, kategorię zakwaterowania oraz cenę całkowitą.', 'Nie rezerwujemy żadnego hotelu przed otrzymaniem zaliczki. Jeśli wybrany hotel nie jest już dostępny, proponujemy inny tej samej kategorii.'] },
        { h: 'Ceny i płatność', p: ['Ceny podajemy w euro (EUR) lub dolarach (USD). Aby potwierdzić rezerwację, wpłacasz zaliczkę w wysokości 30% ceny podróży lub kwotę podaną w ofercie, przez PayPal, Wise lub przelew bankowy.', 'Pozostała kwota jest płatna gotówką (w euro) pierwszego dnia podróży. Płatność kartą wiąże się z dopłatą 5%; przelew bankowy lub Wise – bez dopłaty.', 'O ile oferta nie stanowi inaczej, ceny nie obejmują lotów międzynarodowych, ubezpieczenia podróżnego ani napiwków.'] },
        { h: 'Zasady anulowania', p: ['Zaliczka nie podlega zwrotowi.', 'Przy anulowaniu 10 dni lub więcej przed rozpoczęciem podróży nie płacisz nic więcej.', 'Przy anulowaniu od 9 do 5 dni wcześniej doliczamy także koszty już zapłacone hotelom i dostawcom, których nie można odzyskać.', 'Przy anulowaniu 4 dni lub mniej przed rozpoczęciem albo w razie niestawienia się należna jest pełna cena podróży.', 'Każde anulowanie zgłoś na piśmie (e-mail lub WhatsApp). Zalecamy ubezpieczenie podróżne obejmujące rezygnację.'] },
        { h: 'Zmiany w trakcie podróży', p: ['Możesz poprosić o zmianę trasy; przyjmujemy zmiany w miarę dostępności, a cena może się zmienić. Transport odbywa się samochodem 4x4 lub minivanem w zależności od dostępności, na pustyni zawsze 4x4. Ze względów bezpieczeństwa, pogody lub stanu dróg kierowca może dostosować trasę lub godziny.'] },
        { h: 'Dokumenty i wizy', p: ['Każdy podróżny odpowiada za ważny paszport oraz, jeśli wymaga tego jego obywatelstwo, wizę do Maroka. Po potwierdzeniu podróży wysyłamy plan podróży i dokumenty agencji do wniosku wizowego, ale nie możemy zagwarantować wydania wizy.'] },
        { h: 'Odpowiedzialność i siła wyższa', p: ['Starannie świadczymy usługi opisane w ofercie. Nie odpowiadamy za niewliczone loty, pociągi lub promy, za rzeczy osobiste ani za opóźnienia, zmiany lub odwołania spowodowane zdarzeniami od nas niezależnymi (ekstremalna pogoda, klęski żywiołowe, strajki, zamknięte drogi, epidemie lub decyzje władz). W takich przypadkach w miarę możliwości proponujemy rozwiązania zastępcze.'] },
        { h: 'Prawo właściwe', p: ['Niniejsze warunki podlegają prawu Królestwa Maroka. Spory będą najpierw w miarę możliwości rozwiązywane polubownie; w przeciwnym razie właściwe są sądy w Errachidii (Maroko).'] },
      ],
    },
    about: {
      title: 'O nas',
      intro: `${b} to marka ${COMPANY.name}, lokalnej agencji z siedzibą w Merzoudze, u bram Sahary.`,
      sections: [
        { h: 'Nasza agencja', p: ['Od 12 lat organizujemy prywatne podróże po całym Maroku: wycieczki z każdego lotniska w kraju, noce na pustyni w Merzoudze, aktywności przygodowe, podróże luksusowe i śluby. Współpracujemy z kierowcami z naszego regionu i lokalnymi przewodnikami w miastach takich jak Fez i Marrakesz.'] },
        { h: 'Jak pracujemy', p: ['Piszesz do nas przez WhatsApp lub e-mail, wysyłamy pisemną ofertę z trasą i ceną całkowitą, a Ty potwierdzasz zaliczką. Bez pośredników: przed podróżą i w jej trakcie rozmawiasz bezpośrednio z naszym zespołem.'] },
        { h: 'Dane firmy', p: [`Nazwa firmy: ${COMPANY.name}`, 'Siedziba: Ksar El Khamlia, Merzouga 52202, Errachidia, Maroko', `Rejestr handlowy: RC ${COMPANY.rc} (Errachidia) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Działalność: przewozy turystyczne', `E-mail: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),

  ja: ({ b, s, e, w }) => ({
    nav: { terms: '利用規約・キャンセル', about: '会社概要' },
    company: `${b}は${COMPANY.name}のブランドです · Ksar El Khamlia, Merzouga 52202, Errachidia, モロッコ · ${ID}`,
    terms: {
      title: '利用規約およびキャンセルポリシー',
      intro: `本規約は、${b}（${s}）で予約されるすべてのツアー、宿泊、アクティビティ、送迎に適用されます。`,
      updated: `最終更新日：${UPDATED}`,
      sections: [
        { h: '会社情報', p: [`${b}は、観光輸送の認可を受けたモロッコ企業${COMPANY.name}（本社：Ksar El Khamlia, Merzouga 52202, Errachidia, モロッコ）の商号です。${ID}。`, `お問い合わせ：${e} · WhatsApp ${w}`] },
        { h: 'ご予約', p: ['お客様が書面のお見積りを承諾し、当社がデポジットを受領した時点でご予約が確定します。お見積りには、旅程、含まれるサービスと含まれないサービス、宿泊カテゴリー、合計金額を記載します。', 'デポジットを受領するまでホテルの予約は行いません。ご希望のホテルが満室の場合は、同じカテゴリーの別のホテルをご提案します。'] },
        { h: '料金とお支払い', p: ['料金はユーロ（EUR）または米ドル（USD）で表示します。ご予約の確定には、旅行代金の30％（またはお見積りに記載の金額）のデポジットを、PayPal、Wise、銀行振込のいずれかでお支払いいただきます。', '残金は旅行初日に現金（ユーロ）でお支払いください。クレジットカード払いは5％の手数料がかかります。銀行振込またはWiseは手数料なしです。', 'お見積りに別途記載がない限り、国際線航空券、旅行保険、チップは含まれません。'] },
        { h: 'キャンセルポリシー', p: ['デポジットは返金できません。', '旅行開始の10日以上前のキャンセル：追加のお支払いはありません。', '9日前から5日前までのキャンセル：ホテルや手配先にすでに支払い済みで返金されない費用を追加で申し受けます。', '4日前以降のキャンセル、または不参加の場合：旅行代金の全額を申し受けます。', 'キャンセルは書面（メールまたはWhatsApp）でご連絡ください。キャンセル補償付きの旅行保険へのご加入をおすすめします。'] },
        { h: '旅行中の変更', p: ['旅程の変更をご希望の場合は、空き状況に応じて対応し、料金が変わることがあります。移動は空き状況により4WDまたはミニバンで、砂漠では必ず4WDを使用します。安全、天候、道路状況により、ドライバーがルートや時間を調整することがあります。'] },
        { h: '書類とビザ', p: ['有効なパスポートと、国籍により必要な場合はモロッコ入国ビザの取得は、各旅行者の責任となります。ご旅行確定後、ビザ申請用に旅程表と当社の書類をお送りしますが、ビザの発給を保証することはできません。'] },
        { h: '責任と不可抗力', p: ['当社はお見積りに記載のサービスを誠実に提供します。含まれない航空便・列車・フェリー、お客様の私物、また当社の管理外の事由（異常気象、自然災害、ストライキ、道路閉鎖、感染症、当局の決定など）による遅延・変更・中止については責任を負いません。その場合は可能な限り代替案をご提案します。'] },
        { h: '準拠法', p: ['本規約はモロッコ王国の法律に準拠します。紛争が生じた場合はまず友好的な解決を目指し、解決しない場合はエラシディア（モロッコ）の裁判所を管轄裁判所とします。'] },
      ],
    },
    about: {
      title: '会社概要',
      intro: `${b}は、サハラ砂漠の玄関口メルズーガに拠点を置く地元の旅行会社${COMPANY.name}のブランドです。`,
      sections: [
        { h: '私たちについて', p: ['12年にわたり、モロッコ全土のプライベート旅行を手配してきました。国内すべての空港からのツアー、メルズーガ砂漠での宿泊、アドベンチャー・アクティビティ、ラグジュアリー旅行、ウェディングまで対応します。地元のドライバー、そしてフェズやマラケシュなどの現地ガイドと一緒に仕事をしています。'] },
        { h: 'ご予約の流れ', p: ['WhatsAppまたはメールでご連絡いただくと、旅程と合計金額を記載した書面のお見積りをお送りします。デポジットのお支払いで予約が確定します。仲介業者はなく、旅行前も旅行中も当社チームと直接やり取りできます。'] },
        { h: '会社情報', p: [`会社名：${COMPANY.name}`, '所在地：Ksar El Khamlia, Merzouga 52202, Errachidia, モロッコ', `商業登記：RC ${COMPANY.rc}（Errachidia）· ICE ${COMPANY.ice} · IF ${COMPANY.if}`, '事業内容：観光輸送', `メール：${e} · WhatsApp：${w}`] },
      ],
    },
  }),

  'zh-cn': ({ b, s, e, w }) => ({
    nav: { terms: '条款与取消政策', about: '关于我们' },
    company: `${b} 是 ${COMPANY.name} 旗下品牌 · Ksar El Khamlia, Merzouga 52202, Errachidia, 摩洛哥 · ${ID}`,
    terms: {
      title: '条款与条件及取消政策',
      intro: `本条款适用于通过 ${b}（${s}）预订的所有旅行、住宿、活动和接送服务。`,
      updated: `最后更新：${UPDATED}`,
      sections: [
        { h: '公司信息', p: [`${b} 是 ${COMPANY.name} 的商号。该公司是获得旅游运输许可的摩洛哥企业，注册地址：Ksar El Khamlia, Merzouga 52202（Errachidia，摩洛哥）。${ID}。`, `联系方式：${e} · WhatsApp ${w}`] },
        { h: '预订', p: ['当您接受我们的书面报价且我们收到定金后，预订即告确认。报价会列明行程、包含和不包含的服务、住宿等级以及总价。', '收到定金之前，我们不会预订任何酒店。如所选酒店已无空房，我们会推荐同等级的其他酒店。'] },
        { h: '价格与付款', p: ['价格以欧元（EUR）或美元（USD）标示。确认预订需支付旅行费用 30% 的定金（或报价中注明的金额），可通过 PayPal、Wise 或银行转账支付。', '余款于旅行第一天以现金（欧元）支付。刷卡付款需加收 5% 手续费；银行转账或 Wise 不收取手续费。', '除报价另有说明外，价格不包含国际机票、旅行保险和小费。'] },
        { h: '取消政策', p: ['定金不予退还。', '在旅行开始前 10 天或更早取消：无需再支付任何费用。', '在出发前 9 至 5 天取消：另需支付已付给酒店和供应商且无法退回的费用。', '在出发前 4 天内取消或未到场：需支付全部旅行费用。', '请以书面形式（电子邮件或 WhatsApp）通知取消。我们建议您购买含取消保障的旅行保险。'] },
        { h: '旅途中的变更', p: ['您可以申请更改行程，我们将视情况安排，价格可能随之调整。交通工具视情况为四驱车或小型面包车，沙漠中一律使用四驱车。出于安全、天气或路况原因，司机可能调整路线或时间。'] },
        { h: '证件与签证', p: ['每位旅客须自行持有有效护照，如其国籍需要，还须办理摩洛哥入境签证。行程确认后，我们会提供行程单和旅行社文件用于签证申请，但无法保证签证获批。'] },
        { h: '责任与不可抗力', p: ['我们将认真提供报价中所列的服务。对于不包含的航班、火车或渡轮、个人物品，以及因我们无法控制的事件（极端天气、自然灾害、罢工、道路封闭、疫情或政府决定）造成的延误、变更或取消，我们不承担责任。遇到此类情况，我们会尽可能提供替代方案。'] },
        { h: '适用法律', p: ['本条款受摩洛哥王国法律管辖。如有争议，双方应首先友好协商解决；协商不成的，由埃拉希迪亚（摩洛哥）法院管辖。'] },
      ],
    },
    about: {
      title: '关于我们',
      intro: `${b} 是 ${COMPANY.name} 旗下品牌，一家位于撒哈拉沙漠门户梅尔祖卡的本地旅行社。`,
      sections: [
        { h: '我们的旅行社', p: ['12 年来，我们一直在摩洛哥各地组织私人旅行：从全国各机场出发的线路、梅尔祖卡沙漠过夜、探险活动、奢华旅行和婚礼。我们与本地司机以及菲斯、马拉喀什等城市的当地导游合作。'] },
        { h: '服务流程', p: ['您通过 WhatsApp 或电子邮件联系我们，我们会发送包含行程和总价的书面报价，您支付定金即可确认。没有中间商：旅行前和旅途中您都直接与我们的团队沟通。'] },
        { h: '公司资料', p: [`公司名称：${COMPANY.name}`, '注册地址：Ksar El Khamlia, Merzouga 52202, Errachidia, 摩洛哥', `商业登记：RC ${COMPANY.rc}（Errachidia）· ICE ${COMPANY.ice} · IF ${COMPANY.if}`, '经营范围：旅游运输', `电子邮件：${e} · WhatsApp：${w}`] },
      ],
    },
  }),

  'zh-tw': ({ b, s, e, w }) => ({
    nav: { terms: '條款與取消政策', about: '關於我們' },
    company: `${b} 是 ${COMPANY.name} 旗下品牌 · Ksar El Khamlia, Merzouga 52202, Errachidia, 摩洛哥 · ${ID}`,
    terms: {
      title: '條款與條件及取消政策',
      intro: `本條款適用於透過 ${b}（${s}）預訂的所有旅行、住宿、活動與接送服務。`,
      updated: `最後更新：${UPDATED}`,
      sections: [
        { h: '公司資訊', p: [`${b} 是 ${COMPANY.name} 的商號。該公司為取得觀光運輸許可的摩洛哥企業，登記地址：Ksar El Khamlia, Merzouga 52202（Errachidia，摩洛哥）。${ID}。`, `聯絡方式：${e} · WhatsApp ${w}`] },
        { h: '預訂', p: ['當您接受我們的書面報價且我們收到訂金後，預訂即告確認。報價會列明行程、包含與不包含的服務、住宿等級以及總價。', '收到訂金之前，我們不會預訂任何飯店。如所選飯店已無空房，我們會推薦同等級的其他飯店。'] },
        { h: '價格與付款', p: ['價格以歐元（EUR）或美元（USD）標示。確認預訂需支付旅行費用 30% 的訂金（或報價中註明的金額），可透過 PayPal、Wise 或銀行轉帳支付。', '餘款於旅行第一天以現金（歐元）支付。刷卡付款需加收 5% 手續費；銀行轉帳或 Wise 不收取手續費。', '除報價另有說明外，價格不包含國際機票、旅遊保險和小費。'] },
        { h: '取消政策', p: ['訂金恕不退還。', '於旅行開始前 10 天或更早取消：無需再支付任何費用。', '於出發前 9 至 5 天取消：另需支付已付給飯店和供應商且無法退回的費用。', '於出發前 4 天內取消或未到場：需支付全部旅行費用。', '請以書面方式（電子郵件或 WhatsApp）通知取消。我們建議您投保含取消保障的旅遊保險。'] },
        { h: '旅途中的變更', p: ['您可以申請變更行程，我們將視情況安排，價格可能隨之調整。交通工具視情況為四驅車或小型廂型車，沙漠中一律使用四驅車。基於安全、天氣或路況，司機可能調整路線或時間。'] },
        { h: '證件與簽證', p: ['每位旅客須自行持有有效護照，如其國籍需要，還須辦理摩洛哥入境簽證。行程確認後，我們會提供行程表和旅行社文件以供簽證申請，但無法保證簽證核發。'] },
        { h: '責任與不可抗力', p: ['我們將用心提供報價中所列的服務。對於不包含的航班、火車或渡輪、個人物品，以及因我們無法控制的事件（極端天氣、天然災害、罷工、道路封閉、疫情或政府決定）造成的延誤、變更或取消，我們不承擔責任。遇到此類情況，我們會盡可能提供替代方案。'] },
        { h: '適用法律', p: ['本條款受摩洛哥王國法律管轄。如有爭議，雙方應先友好協商解決；協商不成者，由埃拉希迪亞（摩洛哥）法院管轄。'] },
      ],
    },
    about: {
      title: '關於我們',
      intro: `${b} 是 ${COMPANY.name} 旗下品牌，一家位於撒哈拉沙漠門戶梅爾祖卡的在地旅行社。`,
      sections: [
        { h: '我們的旅行社', p: ['12 年來，我們一直在摩洛哥各地安排私人旅行：從全國各機場出發的行程、梅爾祖卡沙漠過夜、探險活動、奢華旅行與婚禮。我們與在地司機以及菲斯、馬拉喀什等城市的當地導遊合作。'] },
        { h: '服務流程', p: ['您透過 WhatsApp 或電子郵件聯絡我們，我們會寄送包含行程與總價的書面報價，您支付訂金即可確認。沒有中間商：旅行前與旅途中您都直接與我們的團隊溝通。'] },
        { h: '公司資料', p: [`公司名稱：${COMPANY.name}`, '登記地址：Ksar El Khamlia, Merzouga 52202, Errachidia, 摩洛哥', `商業登記：RC ${COMPANY.rc}（Errachidia）· ICE ${COMPANY.ice} · IF ${COMPANY.if}`, '營業項目：觀光運輸', `電子郵件：${e} · WhatsApp：${w}`] },
      ],
    },
  }),
  ru: ({ b, s, e, w }) => ({
    nav: { terms: 'Условия и отмена', about: 'О нас' },
    company: `${b} — торговая марка компании ${COMPANY.name} · Ksar El Khamlia, Мерзуга 52202, Эррашидия, Марокко · ${ID}`,
    terms: {
      title: 'Общие условия и правила отмены бронирования',
      intro: `Эти условия действуют для всех туров, проживания, экскурсий и трансферов, забронированных в ${b} (${s}).`,
      updated: `Последнее обновление: ${UPDATED}`,
      sections: [
        { h: 'Компания', p: [`${b} — торговая марка ${COMPANY.name}, марокканской компании с лицензией на туристические перевозки, расположенной по адресу Ksar El Khamlia, Мерзуга 52202 (Эррашидия, Марокко). ${ID}.`, `Контакты: ${e} · WhatsApp ${w}.`] },
        { h: 'Бронирование', p: ['Бронирование подтверждается, когда вы письменно принимаете наше предложение и мы получаем предоплату. В предложении указаны маршрут, включённые и не включённые услуги, категория проживания и общая стоимость.', 'Мы не бронируем отели до получения предоплаты. Если выбранный отель уже недоступен, мы предложим другой той же категории.'] },
        { h: 'Цены и оплата', p: ['Цены указываются в евро (EUR) или долларах США (USD). Для подтверждения вносится предоплата 30 % стоимости поездки или сумма, указанная в предложении, через PayPal, Wise или банковским переводом.', 'Остаток оплачивается наличными (в евро) в первый день поездки. При оплате банковской картой взимается сбор 5 %; банковский перевод и Wise — без сбора.', 'Если в предложении не указано иное, цены не включают международные перелёты, туристическую страховку и чаевые.'] },
        { h: 'Правила отмены', p: ['Предоплата не возвращается.', 'При отмене за 10 дней и более до начала поездки больше ничего платить не нужно.', 'При отмене за 9–5 дней дополнительно оплачиваются уже понесённые расходы перед отелями и поставщиками, которые невозможно вернуть.', 'При отмене за 4 дня и менее до начала поездки или неявке оплачивается полная стоимость поездки.', 'Об отмене сообщите письменно (по email или в WhatsApp). Рекомендуем туристическую страховку, покрывающую отмену поездки.'] },
        { h: 'Изменения во время поездки', p: ['Вы можете попросить изменить маршрут; мы вносим изменения при наличии возможности, и цена может измениться. Транспорт — внедорожник или минивэн в зависимости от наличия, в пустыне — всегда внедорожник. Из соображений безопасности, погоды или состояния дорог водитель может изменить маршрут или время.'] },
        { h: 'Документы и визы', p: ['Каждый путешественник сам отвечает за действующий паспорт и, если этого требует его гражданство, визу для въезда в Марокко. После подтверждения поездки мы отправляем маршрут и документы агентства для оформления визы, но не можем гарантировать её выдачу.'] },
        { h: 'Ответственность и форс-мажор', p: ['Мы добросовестно оказываем услуги, описанные в предложении. Мы не несём ответственности за не включённые перелёты, поезда и паромы, за личные вещи, а также за задержки, изменения или отмены из-за событий вне нашего контроля (экстремальная погода, стихийные бедствия, забастовки, закрытие дорог, эпидемии или решения властей). В таких случаях мы по возможности предлагаем альтернативы.'] },
        { h: 'Применимое право', p: ['Настоящие условия регулируются законодательством Королевства Марокко. Разногласия по возможности решаются мирным путём; в противном случае спор рассматривается судами Эррашидии (Марокко).'] },
      ],
    },
    about: {
      title: 'О нас',
      intro: `${b} — торговая марка ${COMPANY.name}, местного агентства в Мерзуге, у ворот пустыни Сахара.`,
      sections: [
        { h: 'Наше агентство', p: ['Уже 12 лет мы организуем частные поездки по Марокко: туры из всех аэропортов страны, ночи в пустыне Мерзуги, активный отдых, люксовые путешествия и свадьбы. Мы работаем с водителями из нашего региона и местными гидами в таких городах, как Фес и Марракеш.'] },
        { h: 'Как мы работаем', p: ['Вы пишете нам в WhatsApp или на email, мы присылаем письменное предложение с маршрутом и общей стоимостью, а вы подтверждаете его предоплатой. Без посредников: до и во время поездки вы общаетесь напрямую с нашей командой.'] },
        { h: 'Реквизиты компании', p: [`Название: ${COMPANY.name}`, 'Юридический адрес: Ksar El Khamlia, Мерзуга 52202, Эррашидия, Марокко', `Торговый реестр: RC ${COMPANY.rc} (Эррашидия) · ICE ${COMPANY.ice} · IF ${COMPANY.if}`, 'Деятельность: туристические перевозки', `Email: ${e} · WhatsApp: ${w}`] },
      ],
    },
  }),
};
T['es-mx'] = T.es;
T.zh = T['zh-cn'];
T['pt-br'] = T.pt;

export function legalText(lang, { brand, site, email, wa }) {
  const key = String(lang).toLowerCase();
  const f = T[key] || T[key.slice(0, 2)] || T.en;
  return f({ b: brand, s: site, e: email, w: wa });
}
