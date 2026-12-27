import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";

export default function Quality() {
  return (
    <section className="pb-16 sm:pb-20">
      <div className="container-x grid max-w-[76rem] items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-display text-sm font-semibold text-electric">Notre méthode</p>
          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">Un service de qualité</h2>
          <p className="mt-5 text-lg leading-relaxed">
            Une installation solaire, un forage ou une surveillance mal conçus coûtent cher. Nous étudions votre terrain et vos besoins avant de proposer une solution.
          </p>
          <p className="mt-3 text-lg leading-relaxed">
            Du dimensionnement à la mise en service, vous gardez un seul interlocuteur pour l&apos;ensemble de votre projet.
          </p>
          <ul className="mt-8 grid gap-4 font-display font-semibold text-navy-950 sm:grid-cols-2">
            {["Équipe qualifiée", "Respect des normes", "Matériel garanti", "Maintenance"].map((t) => (
              <li key={t} className="flex items-center gap-4">
                <span className="grid size-8 place-items-center rounded-full bg-sun/30"><Check className="size-4" aria-hidden="true" /></span>
                {t}
              </li>
            ))}
          </ul>
          <Link href="/contact" className="btn-sun mt-9">Parler de mon projet <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-hidden rounded-full">
            <Image src="/images/ampoule.jpg" alt="Jeune pousse dans une ampoule, symbole d'une énergie propre" fill sizes="(min-width: 1024px) 34rem, 90vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
