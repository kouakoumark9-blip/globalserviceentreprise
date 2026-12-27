import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact et devis gratuit",
  description: "Demandez votre devis gratuit par WhatsApp ou e-mail. Global Services Entreprise, Abidjan, Côte d'Ivoire.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <div className="bg-mist pt-20 lg:pt-26">
      <Contact principal />
    </div>
  );
}
