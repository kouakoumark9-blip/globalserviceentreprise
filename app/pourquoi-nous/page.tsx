import type { Metadata } from "next";
import WhyUs from "@/components/WhyUs";
import VideoBand from "@/components/VideoBand";

export const metadata: Metadata = {
  title: "Pourquoi nous choisir",
  description: "Des solutions adaptées, une équipe qualifiée et un accompagnement de l'étude à l'installation, à Abidjan.",
  alternates: { canonical: "/pourquoi-nous" },
};

export default function Page() {
  return (
    <div className="bg-white pt-20 lg:pt-26">
      <WhyUs principal />
      <VideoBand />
    </div>
  );
}
