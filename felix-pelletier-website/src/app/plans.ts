export const plans = [
  {
    id: "solo",
    price: 349,
    monthly: 15,
    fr: {
      name: "Page unique",
      intro:
        "Pour lancer une offre ou présenter vos services en un coup d’œil.",
      features: [
        "1 page, jusqu’à 5 sections",
        "Liens d’appel et de courriel",
        "Sans base de données",
      ],
    },
    en: {
      name: "One page",
      intro: "Launch one offer or give visitors a quick look at your services.",
      features: [
        "1 page with up to 5 sections",
        "Click-to-call and email links",
        "No database",
      ],
    },
  },
  {
    id: "business",
    price: 489,
    monthly: 25,
    fr: {
      name: "Site vitrine",
      intro:
        "Pour détailler vos services et recevoir des demandes de soumission.",
      features: [
        "Jusqu’à 5 pages",
        "Galerie et formulaire de contact externe",
        "Sans serveur applicatif sur mesure",
      ],
    },
    en: {
      name: "Business site",
      intro: "Give each service more space and collect quote requests.",
      features: [
        "Up to 5 pages",
        "Gallery and third-party contact form",
        "No custom backend",
      ],
    },
  },
  {
    id: "custom",
    price: null,
    monthly: 49,
    fr: {
      name: "Application web",
      intro: "Pour gérer des réservations, des comptes ou des données clients.",
      features: [
        "Interface sur mesure",
        "Base de données et API",
        "Intégrations selon vos besoins",
      ],
    },
    en: {
      name: "Web app",
      intro: "Handle bookings, accounts or customer data in one place.",
      features: [
        "Custom interface",
        "Database and API",
        "Third-party integrations as needed",
      ],
    },
  },
];
