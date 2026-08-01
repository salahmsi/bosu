const translations = {
  en: {
    metaTitle: "BOSU — Import & Export Trading",
    metaDescription:
      "BOSU Import & Export Trading — vehicles, commercial trucks, and heavy machinery across global markets.",
    navAbout: "About",
    navTrade: "Trade",
    navContact: "Contact",
    heroHeadline: "Moving vehicles and machinery across borders.",
    heroSupport:
      "Passenger vehicles, commercial trucks, and heavy equipment — sourced and delivered with precision.",
    offerService: "Offer Service",
    aboutLabel: "About",
    aboutTitle: "A trading partner built for scale.",
    aboutCopy:
      "BOSU connects manufacturers, dealers, and buyers across international markets. From showroom fleets to construction sites, we move high-value assets with clarity and care.",
    tradeLabel: "Trade",
    tradeTitle: "What we move.",
    tradeVehicles: "Passenger vehicles",
    tradeVehiclesDesc: "SUVs, sedans, and fleet supply for regional demand.",
    tradeTrucks: "Commercial trucks",
    tradeTrucksDesc: "Heavy-duty haulage and logistics-ready units.",
    tradeMachinery: "Heavy machinery",
    tradeMachineryDesc: "Cranes, construction equipment, and industrial plant.",
    contactLabel: "Contact",
    contactTitle: "Ready to trade.",
    contactCopy:
      "Tell us what you need to import or export. We’ll respond with availability, timelines, and next steps.",
    footerMeta: "Import & Export Trading",
  },
  fr: {
    metaTitle: "BOSU — Import & Export Trading",
    metaDescription:
      "BOSU Import & Export Trading — véhicules, camions commerciaux et engins lourds sur les marchés internationaux.",
    navAbout: "À propos",
    navTrade: "Commerce",
    navContact: "Contact",
    heroHeadline: "Déplacer véhicules et engins au-delà des frontières.",
    heroSupport:
      "Véhicules particuliers, camions commerciaux et engins lourds — sourcés et livrés avec précision.",
    offerService: "Offre de service",
    aboutLabel: "À propos",
    aboutTitle: "Un partenaire commercial pensé pour l’échelle.",
    aboutCopy:
      "BOSU relie fabricants, concessionnaires et acheteurs sur les marchés internationaux. Des flottes de showroom aux chantiers, nous déplaçons des actifs à forte valeur avec clarté et soin.",
    tradeLabel: "Commerce",
    tradeTitle: "Ce que nous déplaçons.",
    tradeVehicles: "Véhicules particuliers",
    tradeVehiclesDesc: "SUV, berlines et flottes pour la demande régionale.",
    tradeTrucks: "Camions commerciaux",
    tradeTrucksDesc: "Unités lourdes prêtes pour le transport et la logistique.",
    tradeMachinery: "Engins lourds",
    tradeMachineryDesc: "Grues, engins de chantier et équipements industriels.",
    contactLabel: "Contact",
    contactTitle: "Prêts à commercer.",
    contactCopy:
      "Dites-nous ce que vous souhaitez importer ou exporter. Nous répondrons avec disponibilités, délais et prochaines étapes.",
    footerMeta: "Import & Export Trading",
  },
};

const langButtons = document.querySelectorAll(".lang-btn");
const offerButton = document.getElementById("offer-service");

function getSavedLang() {
  const saved = localStorage.getItem("bosu-lang");
  if (saved === "en" || saved === "fr") return saved;
  return navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  document.title = dict.metaTitle;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", dict.metaDescription);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] != null) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (key && dict[key] != null) {
      el.setAttribute("aria-label", dict[key]);
    }
  });

  langButtons.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  localStorage.setItem("bosu-lang", lang);
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

if (offerButton) {
  offerButton.addEventListener("click", () => {
    // Placeholder — wire up Offer Service behavior when ready.
    console.info("Offer Service clicked — awaiting next instructions.");
  });
}

setLanguage(getSavedLang());
