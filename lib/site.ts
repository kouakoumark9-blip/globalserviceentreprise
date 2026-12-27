export const site = {
  name: "Global Services Entreprise",
  slogan: "Votre partenaire de confiance pour un avenir durable",
  city: "Abidjan",
  country: "Côte d'Ivoire",
  phoneDisplay: "+225 07 57 09 06 37",
  phoneHref: "tel:+2250757090637",
  whatsappNumber: "2250757090637",
  email: "gsentreprise80@gmail.com",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  // Exemple : ["Lundi au vendredi : 8h à 18h"]. Le bloc reste masqué tant que la liste est vide.
  horaires: [] as string[],
  // Mentions légales : une ligne n'apparaît sur le site qu'une fois remplie.
  legal: {
    formeJuridique: "",
    rccm: "",
    compteContribuable: "",
    directeurPublication: "",
    hebergeur: "",
  },
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/expertises", label: "Nos Expertises" },
  { href: "/pourquoi-nous", label: "Pourquoi Nous" },
  { href: "/contact", label: "Contact" },
];

export const defaultWhatsappMessage =
  "Bonjour Global Services Entreprise, je souhaite obtenir un devis gratuit.";

export function whatsappUrl(message: string = defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
