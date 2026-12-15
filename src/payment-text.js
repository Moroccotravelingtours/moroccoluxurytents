// Formas de pago y opción "guía en ruso" del formulario, en todos los idiomas.
// title/intro/methods: sección "Formas de pago" (página de contacto)
// note: frase antes del enlace a "Condiciones y cancelación"
// form/options: desplegable del formulario de reserva · guide: casilla "guía en ruso"
// ruNote (solo ruso): aviso honesto para pagos desde Rusia
export const PAY = {
  en: {
    title: "Payment methods", intro: "You can pay for your booking and your stay by:",
    methods: ["Bank transfer", "Credit or debit card", "Wise (TransferWise)", "PayPal", "Cash in euros (EUR) or US dollars (USD)"],
    note: "Deposit and payment conditions:",
    form: "Preferred payment method", options: ["Bank transfer", "Card", "Wise", "PayPal", "Cash in euros (EUR)", "Cash in US dollars (USD)"],
    guide: "Russian-speaking guide (subject to availability)",
  },
  es: {
    title: "Formas de pago", intro: "Puedes pagar tu reserva y tu estancia con:",
    methods: ["Transferencia bancaria", "Tarjeta de crédito o débito", "Wise (TransferWise)", "PayPal", "Efectivo en euros (EUR) o dólares (USD)"],
    note: "Depósito y condiciones de pago:",
    form: "Forma de pago preferida", options: ["Transferencia bancaria", "Tarjeta", "Wise", "PayPal", "Efectivo en euros (EUR)", "Efectivo en dólares (USD)"],
    guide: "Guía en ruso (según disponibilidad)",
  },
  fr: {
    title: "Moyens de paiement", intro: "Vous pouvez régler votre réservation et votre séjour par :",
    methods: ["Virement bancaire", "Carte bancaire", "Wise (TransferWise)", "PayPal", "Espèces en euros (EUR) ou en dollars (USD)"],
    note: "Acompte et conditions de paiement :",
    form: "Moyen de paiement souhaité", options: ["Virement bancaire", "Carte bancaire", "Wise", "PayPal", "Espèces en euros (EUR)", "Espèces en dollars (USD)"],
    guide: "Guide russophone (selon disponibilité)",
  },
  de: {
    title: "Zahlungsarten", intro: "Ihre Buchung und Ihren Aufenthalt können Sie bezahlen per:",
    methods: ["Banküberweisung", "Kredit- oder Debitkarte", "Wise (TransferWise)", "PayPal", "Bargeld in Euro (EUR) oder US-Dollar (USD)"],
    note: "Anzahlung und Zahlungsbedingungen:",
    form: "Bevorzugte Zahlungsart", options: ["Banküberweisung", "Karte", "Wise", "PayPal", "Bar in Euro (EUR)", "Bar in US-Dollar (USD)"],
    guide: "Russischsprachiger Guide (je nach Verfügbarkeit)",
  },
  it: {
    title: "Metodi di pagamento", intro: "Puoi pagare la prenotazione e il soggiorno con:",
    methods: ["Bonifico bancario", "Carta di credito o di debito", "Wise (TransferWise)", "PayPal", "Contanti in euro (EUR) o dollari (USD)"],
    note: "Acconto e condizioni di pagamento:",
    form: "Metodo di pagamento preferito", options: ["Bonifico bancario", "Carta", "Wise", "PayPal", "Contanti in euro (EUR)", "Contanti in dollari (USD)"],
    guide: "Guida di lingua russa (secondo disponibilità)",
  },
  nl: {
    title: "Betaalmethoden", intro: "Je kunt je boeking en je verblijf betalen met:",
    methods: ["Bankoverschrijving", "Creditcard of betaalkaart", "Wise (TransferWise)", "PayPal", "Contant in euro (EUR) of dollar (USD)"],
    note: "Aanbetaling en betalingsvoorwaarden:",
    form: "Gewenste betaalmethode", options: ["Bankoverschrijving", "Kaart", "Wise", "PayPal", "Contant in euro (EUR)", "Contant in dollar (USD)"],
    guide: "Russischsprekende gids (afhankelijk van beschikbaarheid)",
  },
  pt: {
    title: "Formas de pagamento", intro: "Pode pagar a sua reserva e a estadia com:",
    methods: ["Transferência bancária", "Cartão de crédito ou débito", "Wise (TransferWise)", "PayPal", "Dinheiro em euros (EUR) ou dólares (USD)"],
    note: "Sinal e condições de pagamento:",
    form: "Forma de pagamento preferida", options: ["Transferência bancária", "Cartão", "Wise", "PayPal", "Dinheiro em euros (EUR)", "Dinheiro em dólares (USD)"],
    guide: "Guia de língua russa (sujeito a disponibilidade)",
  },
  pl: {
    title: "Formy płatności", intro: "Za rezerwację i pobyt możesz zapłacić:",
    methods: ["przelewem bankowym", "kartą kredytową lub debetową", "przez Wise (TransferWise)", "przez PayPal", "gotówką w euro (EUR) lub dolarach (USD)"],
    note: "Zaliczka i warunki płatności:",
    form: "Preferowana forma płatności", options: ["Przelew bankowy", "Karta", "Wise", "PayPal", "Gotówka w euro (EUR)", "Gotówka w dolarach (USD)"],
    guide: "Przewodnik mówiący po rosyjsku (w miarę dostępności)",
  },
  zh: {
    title: "付款方式", intro: "您可以通过以下方式支付预订和住宿费用：",
    methods: ["银行转账", "信用卡或借记卡", "Wise（TransferWise）", "PayPal", "欧元（EUR）或美元（USD）现金"],
    note: "订金与付款条款：",
    form: "首选付款方式", options: ["银行转账", "银行卡", "Wise", "PayPal", "欧元现金（EUR）", "美元现金（USD）"],
    guide: "俄语导游（视情况安排）",
  },
  ru: {
    title: "Способы оплаты", intro: "Оплатить бронирование и проживание можно:",
    methods: ["банковским переводом", "банковской картой", "через Wise (TransferWise)", "через PayPal", "наличными в евро (EUR) или долларах США (USD)"],
    note: "Предоплата и условия оплаты:",
    form: "Предпочтительный способ оплаты", options: ["Банковский перевод", "Банковская карта", "Wise", "PayPal", "Наличные в евро (EUR)", "Наличные в долларах (USD)"],
    guide: "Русскоговорящий гид (по наличию)",
    ruNote: "Важно: карты российских банков, PayPal и Wise, как правило, не работают из России. Эти способы подходят путешественникам, которые живут за пределами России или имеют карту либо счёт в иностранном банке. Если вы платите из России, напишите нам в WhatsApp или Telegram — вместе подберём самый удобный вариант.",
  },
};
