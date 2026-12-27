import { expertises } from "./expertises";

export type Service = {
  slug: string;
  title: string;
  intro: string;
  description: string[];
  pointsTitle: string;
  points: string[];
  aPreparer: string[];
  image?: string;
  imageAlt?: string;
  icon?: string;
  formLabel?: string;
};

/** Textes propres aux trois pôles (titres, listes et photos viennent de lib/expertises). */
const poles: Record<string, string[]> = {
  solaire: [
    "Le soleil est disponible toute l'année en Côte d'Ivoire. Un système solaire bien dimensionné produit votre électricité sur place et vous rend moins dépendant du réseau.",
    "Un système autonome fonctionne avec ses propres batteries, sans raccordement. Un système hybride combine le solaire, les batteries et le réseau CIE : vous gardez du courant pendant les coupures.",
    "Nous partons de vos appareils et de vos habitudes de consommation pour choisir le nombre de panneaux, la capacité des batteries et la puissance de l'onduleur.",
  ],
  forage: [
    "Un forage vous donne votre propre source d'eau. Équipé d'une pompe solaire, il fonctionne sans carburant et sans raccordement électrique.",
    "La pompe immergée remonte l'eau pendant les heures d'ensoleillement ; un réservoir permet d'en disposer aussi le soir et la nuit.",
    "La profondeur, le débit et l'équipement dépendent de votre terrain et de vos besoins : maison, cultures, élevage ou village.",
  ],
  cameras: [
    "Les caméras solaires surveillent vos biens là où il n'y a pas de prise électrique : terrain, chantier, plantation, entrepôt ou domicile.",
    "Elles se connectent en 4G avec une carte SIM, ou en Wi-Fi quand un réseau est disponible sur place. Vous consultez les images en direct sur votre smartphone.",
    "Nous choisissons avec vous les emplacements, l'angle de chaque caméra et l'autonomie nécessaire.",
  ],
};

export const services: Service[] = [
  ...expertises.map((e) => ({
    slug: e.id,
    title: e.title,
    intro: e.tagline,
    description: poles[e.id],
    pointsTitle: "Ce que comprend le service",
    points: e.services,
    aPreparer: e.aPreparer,
    image: e.image,
    imageAlt: e.imageAlt,
    formLabel: e.formLabel,
  })),
  {
    slug: "installer",
    title: "Installer",
    intro: "La pose et la mise en service de vos équipements solaires, de vos pompes et de vos caméras.",
    description: [
      "Une bonne installation décide de la performance et de la durée de vie du matériel : orientation des panneaux, fixations, câblage et protections électriques.",
      "Nous préparons le chantier à partir de l'étude, posons et raccordons les équipements, puis vérifions leur fonctionnement avec vous avant la remise.",
    ],
    pointsTitle: "Les étapes",
    points: ["Visite et préparation du site", "Pose et fixation des équipements", "Raccordement et protections", "Mise en service et essais", "Explication du fonctionnement"],
    aPreparer: ["Le lieu de l'installation", "Les équipements souhaités", "La date à laquelle vous voulez commencer"],
    icon: "installer",
  },
  {
    slug: "maintenir",
    title: "Maintenir",
    intro: "L'entretien préventif et le dépannage de vos installations.",
    description: [
      "La poussière sur les panneaux, une batterie fatiguée ou un connecteur desserré suffisent à faire baisser les performances.",
      "Un entretien régulier permet de repérer ces défauts avant la panne. En cas de problème, nous recherchons la cause puis nous vous proposons la réparation adaptée.",
    ],
    pointsTitle: "Ce que nous vérifions",
    points: ["Propreté et fixation des panneaux", "État des batteries", "Câblage et protections", "Fonctionnement de la pompe", "Image et connexion des caméras"],
    aPreparer: ["Le type d'installation et son âge", "Le problème constaté", "Des photos du matériel"],
    icon: "maintenir",
  },
  {
    slug: "controler",
    title: "Contrôler",
    intro: "Des essais et des mesures pour savoir si votre installation fait bien son travail.",
    description: [
      "Un équipement peut sembler fonctionner et produire moins que prévu. Le contrôle compare ce que votre installation donne à ce qu'elle devrait donner.",
      "Nous mesurons la production électrique, le débit d'eau ou la qualité de l'image, puis nous vous expliquons le résultat et les corrections possibles.",
    ],
    pointsTitle: "Ce que nous contrôlons",
    points: ["Production des panneaux", "Charge et autonomie des batteries", "Débit de la pompe", "Qualité de l'image et accès à distance", "Sécurité du câblage"],
    aPreparer: ["Le type d'installation à contrôler", "Ce qui vous inquiète", "Les documents ou factures du matériel, si vous les avez"],
    icon: "controler",
  },
  {
    slug: "equiper",
    title: "Équiper",
    intro: "Le choix d'un matériel adapté à votre terrain, à votre consommation et à votre budget.",
    description: [
      "Un matériel trop petit ne couvre pas vos besoins ; trop grand, il coûte inutilement cher. Le bon choix part de ce que vous voulez alimenter, pomper ou surveiller.",
      "Nous vous conseillons des équipements compatibles entre eux : panneaux, batteries, onduleurs, pompes et caméras.",
    ],
    pointsTitle: "Le matériel concerné",
    points: ["Panneaux solaires", "Batteries et onduleurs", "Pompes immergées", "Caméras solaires 4G/Wi-Fi", "Câbles et protections"],
    aPreparer: ["Votre besoin principal", "Votre budget approximatif", "Le matériel que vous possédez déjà"],
    icon: "equiper",
  },
];
