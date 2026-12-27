import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Plus } from "lucide-react";
import { expertises } from "@/lib/expertises";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const devis = (label: string) => `/contact?expertise=${encodeURIComponent(label)}`;

export default function Expertises({ principal = false }: { principal?: boolean }) {
  return (
    <section id="expertises" className="bg-mist py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading principal={principal} eyebrow="Nos expertises" title="Nos 3 pôles d'expertise">
          De l&apos;électricité à l&apos;eau, jusqu&apos;à la sécurité de vos biens : un seul interlocuteur pour votre projet.
        </SectionHeading>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {expertises.map((e, i) => {
            return (
              <Reveal key={e.id} delay={i * 120} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition duration-300 hover:shadow-xl motion-safe:hover:-translate-y-1.5">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={e.image} alt={e.imageAlt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-500 motion-safe:group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold">{e.title}</h3>
                    <p className="mt-2 font-medium text-electric">{e.tagline}</p>
                    <ul className="mt-5 space-y-3 text-[15px]">
                      {e.services.map((s) => (
                        <li key={s} className="flex gap-3">
                          <Check className="mt-0.5 size-5 shrink-0 text-electric" aria-hidden="true" />
                          {s}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-col gap-2 pt-6">
                      <Link href={devis(e.formLabel)} data-expertise={e.formLabel} className="btn bg-navy-950 text-white hover:bg-navy-800">
                        Devis {e.formLabel} <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                      <Link href={`/services/${e.id}`} className="inline-flex min-h-11 items-center justify-center gap-1.5 text-sm font-bold text-electric hover:underline">
                        <Plus className="size-4" aria-hidden="true" /> En savoir plus
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

    </section>
  );
}
