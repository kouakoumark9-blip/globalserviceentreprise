export type ExpertiseId = "solaire" | "forage" | "cameras";

export const expertises: {
  id: ExpertiseId;
  title: string;
  formLabel: string;
  tagline: string;
  image: string;
  imageAlt: string;
  services: string[];
  pourQui: string;
  aPreparer: string[];
}[] = [
  {
    id: "solaire",
    title: "Énergie solaire",
    formLabel: "Énergie Solaire",
    tagline: "Optez pour une énergie fiable, économique et respectueuse de l'environnement.",
    image: "/images/solaire.jpg",
    imageAlt: "Technicien casqué fixant des panneaux solaires sur une toiture",
    services: [
      "Installation de systèmes solaires autonomes et hybrides",
      "Alimentation des maisons, bureaux et entreprises",
      "Panneaux solaires et batteries haute performance",
      "Solutions pour réduire vos factures d'électricité (CIE)",
      "Étude, dimensionnement et installation personnalisés",
    ],
    pourQui: "Maisons, bureaux, commerces et entreprises qui veulent réduire leur facture ou rester alimentés pendant les coupures.",
    aPreparer: [
      "Le montant moyen de votre facture CIE",
      "La liste des appareils à alimenter",
      "Une photo de la toiture ou de l'espace disponible",
    ],
  },
  {
    id: "forage",
    title: "Forage hydraulique à équipement solaire",
    formLabel: "Forage Hydraulique",
    tagline: "Accédez à l'eau grâce à des installations performantes et autonomes.",
    image: "/images/forage.jpg",
    imageAlt: "Eau claire coulant d'une pompe de forage dans un village",
    services: [
      "Réalisation de forages hydrauliques",
      "Installation de pompes immergées solaires",
      "Systèmes de pompage alimentés par énergie solaire",
      "Solutions d'approvisionnement en eau pour particuliers, exploitations agricoles et collectivités",
    ],
    pourQui: "Particuliers, exploitations agricoles et collectivités qui ont besoin d'une source d'eau autonome.",
    aPreparer: [
      "La localisation précise du terrain",
      "L'usage prévu : domestique, agricole ou collectif",
      "Le volume d'eau souhaité par jour",
    ],
  },
  {
    id: "cameras",
    title: "Caméras de surveillance solaires",
    formLabel: "Caméras Solaires",
    tagline: "Protégez vos biens et renforcez votre sécurité grâce à la technologie.",
    image: "/images/cameras.jpg",
    imageAlt: "Deux caméras de surveillance fixées sur un mur",
    services: [
      "Installation de caméras de surveillance solaires 4G/Wi-Fi",
      "Surveillance des domiciles, commerces et entreprises",
      "Solutions adaptées aux zones sans électricité",
      "Surveillance à distance en temps réel sur smartphone",
    ],
    pourQui: "Domiciles, commerces, entreprises, chantiers et plantations, y compris sans raccordement électrique.",
    aPreparer: [
      "Le nombre de zones à surveiller",
      "La couverture réseau sur place (4G ou Wi-Fi)",
      "Des photos des accès à protéger",
    ],
  },
];
