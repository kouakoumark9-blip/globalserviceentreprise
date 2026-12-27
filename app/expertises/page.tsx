import type { Metadata } from "next";
import Expertises from "@/components/Expertises";

export const metadata: Metadata = {
  title: "Nos expertises : solaire, forage et caméras",
  description: "Installation solaire, forage hydraulique à pompe solaire et caméras de surveillance solaires à Abidjan et en Côte d'Ivoire.",
  alternates: { canonical: "/expertises" },
};

export default function Page() {
  return (
    <div className="bg-mist pt-20 lg:pt-26">
      <Expertises principal />
    </div>
  );
}
