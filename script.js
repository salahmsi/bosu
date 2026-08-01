const DOWNLOAD_HREF = "assets/downloads/BOSU-Services-Offre-de-Service.docx";
const DOWNLOAD_NAME = {
  en: "BOSU-Trading-Corporate-Profile-Service-Offer.docx",
  fr: "BOSU-Trading-Dossier-Presentation-Offre-de-Service.docx",
};

const translations = {
  en: {
    metaTitle: "BOSU TRADING — Commercial Supply & Industrial Solutions",
    metaDescription:
      "BOSU TRADING — industrial procurement, commercial trading, and equipment supply for energy, mining, oil & gas, and construction.",
    navAbout: "About",
    navActivities: "Activities",
    navPartners: "Partners",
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
    partnersLabel: "Partners",
    partnersTitle: "Strategic brands we work with.",
    partnerTas: "Precision mechanical components, gears, and gearbox replacement parts.",
    partnerAfritrac: "Certified mechanical solutions and specialized equipment distribution.",
    partnerZoomlion: "Mobile cranes, telescopic cranes, and heavy lifting equipment.",
    partnerXcmg: "Wheel loaders, earthmoving machinery, and road construction equipment.",
    partnerToyota: "Commercial 4x4 utility vehicles and industrial pick-up trucks.",
    trackLabel: "Track record",
    trackTitle: "Selected deliveries.",
    trackElwassal: "Gravel crushing plant machinery, transport trucks, and heavy loaders.",
    trackChetehouna: "Ready-mix concrete plant machinery and specialized spare parts.",
    trackHassa: "Mechanical components and spare parts for stone crushing operations.",
    trackAgrolog: "Commercial trucks and fleet logistics equipment.",
    trackBenbordi: "Regular supply of mechanical spare parts and maintenance equipment.",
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
    navPartners: "Partenaires",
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
    partnersLabel: "Partenaires",
    partnersTitle: "Marques stratégiques.",
    partnerTas: "Composants mécaniques de précision, pignons et pièces de boîtes de vitesses.",
    partnerAfritrac: "Solutions mécaniques certifiées et distribution d’équipements spécialisés.",
    partnerZoomlion: "Grues mobiles, télescopiques et équipements de levage.",
    partnerXcmg: "Chargeuses, engins de terrassement et équipements de construction routière.",
    partnerToyota: "Véhicules utilitaires tout-terrain (4x4) et pick-up industriels.",
    trackLabel: "Références",
    trackTitle: "Projets réalisés.",
    trackElwassal:
      "Équipements de concasseurs à gravier, camions de transport et chargeuses lourdes.",
    trackChetehouna: "Équipements et pièces de rechange pour station et centrale à béton.",
    trackHassa: "Pièces mécaniques et composants pour concasseurs et carrières.",
    trackAgrolog: "Camions de transport et solutions logistiques pour parc roulant.",
    trackBenbordi: "Fourniture régulière de pièces de rechange mécaniques d’origine.",
    contactLabel: "Contact",
    contactTitle: "Parlons de votre prochain besoin.",
    contactCopy:
      "BOSU TRADING — Gérant Adel Chetehouna. Indiquez vos besoins et nous répondrons avec disponibilités, délais et prochaines étapes.",
    footerMeta: "Fourniture Industrielle & Solutions",
  },
};

const langButtons = document.querySelectorAll(".lang-btn");
const offerLink = document.getElementById("offer-service");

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

  if (offerLink) {
    offerLink.setAttribute("href", DOWNLOAD_HREF);
    offerLink.setAttribute("download", DOWNLOAD_NAME[lang]);
  }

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

setLanguage(getSavedLang());
