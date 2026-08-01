const translations = {
  en: {
    metaTitle: "BOSU TRADING — Commercial Supply & Industrial Solutions",
    metaDescription:
      "BOSU TRADING — industrial procurement, commercial trading, and equipment supply for energy, mining, oil & gas, and construction.",
    navAbout: "About",
    navActivities: "Activities",
    navContact: "Contact",
    heroKicker: "Commercial Supply & Industrial Solutions",
    heroHeadline: "Industrial supply, heavy equipment, and security solutions.",
    heroSupport:
      "Turnkey solutions for the energy, mining, oil & gas, and construction sectors — nationally and internationally.",
    offerService: "Service Offer",
    aboutLabel: "About",
    aboutTitle: "Corporate overview",
    aboutCopy1:
      "BOSU TRADING is a dynamic and premier supply and service provider operating nationally and internationally, specialized in industrial procurement, commercial trading, and equipment supply.",
    aboutCopy2:
      "Leveraging extensive logistical expertise and a robust network of global manufacturing partners, we are committed to delivering turnkey solutions tailored to the strict operational demands of the energy, mining, oil & gas, and construction sectors.",
    activitiesLabel: "Activities",
    activitiesTitle: "What we supply.",
    actVehicles: "Heavy Vehicles & Machinery",
    actVehiclesDesc:
      "Utility vehicles, trucks, and heavy machinery — plus genuine OEM spare parts for engines and axles, with specialized sourcing for transport fleets and mining.",
    actGenerators: "Generators & Construction Equipment",
    actGeneratorsDesc:
      "Industrial power generators and engine components, plus construction-site tubular scaffolding and heavy fittings.",
    actSafety: "Fire Safety & Access Control",
    actSafetyDesc:
      "Fire suppression and industrial security gear, guard tour patrol monitoring, and smart biometric access.",
    contactLabel: "Contact",
    contactTitle: "Let’s discuss your next supply.",
    contactCopy:
      "BOSU TRADING — Managing Director Adel Chetehouna. Share your requirements and we’ll respond with availability, timelines, and next steps.",
    footerMeta: "Commercial Supply & Industrial Solutions",
  },
  fr: {
    metaTitle: "BOSU TRADING — Fourniture Industrielle & Solutions",
    metaDescription:
      "BOSU TRADING — approvisionnement industriel, commerce et fourniture d’équipements pour l’énergie, les mines, le pétrole & gaz et le BTP.",
    navAbout: "À propos",
    navActivities: "Activités",
    navContact: "Contact",
    heroKicker: "Fourniture Industrielle, Équipements Lourds & Solutions de Sécurité",
    heroHeadline: "Fourniture industrielle, engins lourds et solutions de sécurité.",
    heroSupport:
      "Solutions clés en main pour l’énergie, les mines, le pétrole & gaz et le BTP — à l’échelle nationale et internationale.",
    offerService: "Offre de service",
    aboutLabel: "À propos",
    aboutTitle: "Présentation générale",
    aboutCopy1:
      "BOSU TRADING est une entreprise dynamique et hautement qualifiée, opérant à l’échelle nationale et internationale dans le domaine du commerce, du réapprovisionnement industriel et de la fourniture d’équipements.",
    aboutCopy2:
      "Forts d’une solide expertise logistique et d’un réseau étendu de partenaires manufacturiers mondiaux, nous nous engageons à offrir des solutions clés en main répondant aux exigences rigoureuses des secteurs de l’énergie, minier, pétrolier & gaz et du bâtiment et des travaux publics (BTP).",
    activitiesLabel: "Activités",
    activitiesTitle: "Ce que nous fournissons.",
    actVehicles: "Véhicules Industriels & Engins Lourds",
    actVehiclesDesc:
      "Véhicules utilitaires, camions et engins lourds — pièces d’origine (OEM) pour moteurs et transmissions, sourcing spécialisé pour flottes lourdes et carrières.",
    actGenerators: "Groupes Électrogènes & Matériel BTP",
    actGeneratorsDesc:
      "Groupes électrogènes industriels toutes puissances, composants moteurs, échafaudages homologués et fittings lourds.",
    actSafety: "Sécurité Anti-Incendie & Contrôle d’Accès",
    actSafetyDesc:
      "Extinction d’incendie et protection industrielle, contrôle de ronde intelligent (Guard Tour) et accès biométrique.",
    contactLabel: "Contact",
    contactTitle: "Parlons de votre prochain besoin.",
    contactCopy:
      "BOSU TRADING — Gérant Adel Chetehouna. Indiquez vos besoins et nous répondrons avec disponibilités, délais et prochaines étapes.",
    footerMeta: "Fourniture Industrielle & Solutions",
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
  });
}

setLanguage(getSavedLang());
