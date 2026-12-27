import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const piliers = [
  { icon: "adapte", title: "Des solutions adaptées à vos besoins", text: "Sur-mesure, selon votre budget et votre terrain." },
  { icon: "technique", title: "Une approche professionnelle et technique", text: "Une équipe qualifiée et le respect des normes." },
  { icon: "equipements", title: "Des équipements sélectionnés avec soin", text: "Du matériel durable et garanti." },
  { icon: "accompagnement", title: "Un accompagnement de l'étude à l'installation", text: "Un suivi clé en main et la maintenance." },
  { icon: "durable", title: "Des solutions innovantes et durables", text: "Des technologies propres et rentables." },
];

export default function WhyUs({ principal = false }: { principal?: boolean }) {
  return (
    <section id="pourquoi-nous" className="py-16 sm:py-20">
      <div className="container-x max-w-[76rem]">
        <SectionHeading principal={principal} eyebrow="Nos engagements" title="Pourquoi choisir Global Services Entreprise ?" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-6 lg:grid-cols-5 lg:gap-4">
          {piliers.map(({ icon, title, text }, i) => (
            <li key={title} className="sm:last:col-span-2 [perspective:900px] lg:last:col-span-1">
              <Reveal delay={i * 80} className="h-full">
                <div className="carte-3d relative flex h-full items-center gap-4 rounded-xl p-4 text-left sm:block sm:px-3 sm:py-6 sm:text-center xl:px-4 xl:py-8">
                  <span className="pastille-3d shrink-0 sm:mx-auto">
                    <Image src={`/icons/ic-${icon}.png`} alt="" width={64} height={64} unoptimized className="icone-3d size-14" />
                  </span>
                  <div>
                    <h3 className="text-base leading-snug font-bold sm:mt-4 sm:text-[0.9rem] xl:text-base">{title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed sm:mt-2">{text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
