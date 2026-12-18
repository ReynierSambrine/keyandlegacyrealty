const translations = {
  en: {
    brandLabel: "Key & Legacy Realty, home",
    navigationLabel: "Main navigation",
    languageLabel: "Language",
    navServices: "Buy/Sell",
    navListings: "Listings",
    navAbout: "About Us",
    navAgents: "Agents",
    navContact: "Contact",
    heroEyebrow: "YOUR NEXT CHAPTER STARTS HERE",
    heroTitle: "A place to",
    heroTitleSecond: "live",
    heroTitleEmphasis: "what's next.",
    heroDescription: "We'll help you find a home that feels like yours, today and in the future.",
    heroButton: "Let's talk about your next home",
    heroFooterLink: "DISCOVER A NEW WAY TO FIND YOUR PLACE",
    heroFooterTagline: "HOMES WITH INTENTION",
    introEyebrow: "MORE THAN AN ADDRESS",
    introTitle: "Your home is part of your story.",
    introDescription: "Buying or selling a property is an important step. We're here to listen, guide you and make every decision feel clearer.",
    introLink: "Discover how we can help",
    buyTitle: "Buy",
    buyDescription: "Find a property that fits your life and your plans.",
    sellTitle: "Sell",
    sellDescription: "Take the next step with guidance at every stage.",
    investTitle: "Invest",
    investDescription: "Explore your options with a conversation focused on your goals.",
    listingsEyebrow: "LISTINGS",
    listingsTitle: "Featured properties.",
    listingsNote: "Coming soon: our available properties.",
    agentsEyebrow: "AGENTS",
    agentsTitle: "Meet our agents.",
    agentsNote: "Coming soon: our team.",
    agentWebsite: "Visit my website",
    contactEyebrow: "CONTACT",
    contactTitle: "Let's talk.",
    footerTagline: "A home for every chapter.",
    footerContact: "Let's talk",
    pageTitle: "Key & Legacy Realty | Find your place",
    pageDescription: "Key & Legacy Realty: find a home that fits your life and your future plans."
  },
  it: {
    brandLabel: "Key & Legacy Realty, pagina iniziale",
    navigationLabel: "Navigazione principale",
    languageLabel: "Lingua",
    navServices: "Comprare/Vendere",
    navListings: "Immobili",
    navAbout: "Chi siamo",
    navAgents: "Agenti",
    navContact: "Contatti",
    heroEyebrow: "IL TUO PROSSIMO CAPITOLO INIZIA QUI",
    heroTitle: "Un luogo per",
    heroTitleSecond: "vivere",
    heroTitleEmphasis: "ciò che verrà.",
    heroDescription: "Ti aiutiamo a trovare una casa che senti tua, oggi e in futuro.",
    heroButton: "Parliamo della tua prossima casa",
    heroFooterLink: "SCOPRI UN NUOVO MODO DI TROVARE IL TUO POSTO",
    heroFooterTagline: "CASE PENSATE CON CURA",
    introEyebrow: "PIÙ DI UN INDIRIZZO",
    introTitle: "La tua casa fa parte della tua storia.",
    introDescription: "Comprare o vendere un immobile è un passo importante. Siamo qui per ascoltarti, guidarti e aiutarti a prendere ogni decisione con maggiore chiarezza.",
    introLink: "Scopri come possiamo aiutarti",
    buyTitle: "Comprare",
    buyDescription: "Trova un immobile adatto alla tua vita e ai tuoi progetti.",
    sellTitle: "Vendere",
    sellDescription: "Fai il prossimo passo con il nostro supporto in ogni fase.",
    investTitle: "Investire",
    investDescription: "Esplora le tue opzioni con una conversazione incentrata sui tuoi obiettivi.",
    listingsEyebrow: "IMMOBILI",
    listingsTitle: "Immobili in evidenza.",
    listingsNote: "Prossimamente: i nostri immobili disponibili.",
    agentsEyebrow: "AGENTI",
    agentsTitle: "Conosci i nostri agenti.",
    agentsNote: "Prossimamente: il nostro team.",
    agentWebsite: "Visita il mio sito web",
    contactEyebrow: "CONTATTI",
    contactTitle: "Parliamone.",
    footerTagline: "Una casa per ogni capitolo.",
    footerContact: "Parliamone",
    pageTitle: "Key & Legacy Realty | Trova il tuo posto",
    pageDescription: "Key & Legacy Realty: trova una casa adatta alla tua vita e ai tuoi progetti futuri."
  }
};

const textElements = document.querySelectorAll("[data-i18n]");
const ariaElements = document.querySelectorAll("[data-i18n-aria]");
const description = document.querySelector('meta[name="description"]');
const spanish = {
  pageTitle: document.title,
  pageDescription: description.content
};

textElements.forEach((element) => {
  spanish[element.dataset.i18n] = element.textContent.trim();
});
ariaElements.forEach((element) => {
  spanish[element.dataset.i18nAria] = element.getAttribute("aria-label");
});
translations.es = spanish;

document.querySelector("#language").addEventListener("change", (event) => {
  const language = event.target.value;
  const translation = translations[language];

  document.documentElement.lang = language;
  document.title = translation.pageTitle;
  description.content = translation.pageDescription;
  textElements.forEach((element) => {
    element.textContent = translation[element.dataset.i18n];
  });
  ariaElements.forEach((element) => {
    element.setAttribute("aria-label", translation[element.dataset.i18nAria]);
  });
});
