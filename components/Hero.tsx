import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

export default function Hero() {
  return (
    <section id="accueil" className="relative mt-20 flex min-h-[40rem] items-end lg:items-center overflow-hidden bg-navy-950 lg:mt-26 lg:min-h-[max(36rem,42vw)]">
      <Image src="/images/hero.jpg" alt="Technicien casqué installant un panneau solaire sur un toit au coucher du soleil" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover object-[62%_0%] lg:object-[center_8%]" />
      <div className="container-x relative pt-16 pb-10 lg:py-16">
        <p className="[text-shadow:0_1px_3px_rgb(0_0_0/.95),0_0_20px_rgb(0_0_0/.8)] font-display text-sm font-semibold !text-sun-light sm:text-base">Global Services Entreprise</p>
        <h1 className="[text-shadow:0_1px_3px_rgb(0_0_0/.95),0_0_20px_rgb(0_0_0/.8)] mt-3 max-w-xl text-4xl leading-[1.1] font-extrabold !text-white sm:text-5xl lg:text-[3.4rem]">Énergie solaire, forage et sécurité à Abidjan</h1>
        <p className="[text-shadow:0_1px_3px_rgb(0_0_0/.95),0_0_20px_rgb(0_0_0/.8)] mt-5 max-w-lg text-lg leading-relaxed font-medium text-white sm:text-xl">
          Votre confort, votre autonomie énergétique et votre sécurité sont nos priorités.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn-sun">
            Devis gratuit <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <Link href="/expertises" className="btn bg-white text-navy-950 shadow-lg hover:bg-mist">Nos expertises</Link>
        </div>
      </div>
    </section>
  );
}
