import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: `${service.title} à Abidjan`, description: service.intro, alternates: { canonical: `/services/${slug}` } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const devis = service.formLabel ? `/contact?expertise=${encodeURIComponent(service.formLabel)}` : "/contact";

  return (
    <div className="pt-20 lg:pt-26">
      <article>
        <header className="bg-mist py-12 sm:py-16">
          <div className="container-x grid max-w-[76rem] items-center gap-10 lg:grid-cols-2">
            <div>
              <Link href="/expertises" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-electric hover:underline">
                <ArrowLeft className="size-4" aria-hidden="true" /> Nos expertises
              </Link>
              <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">{service.title}</h1>
              <p className="mt-4 text-xl leading-relaxed text-electric">{service.intro}</p>
              <Link href={devis} data-expertise={service.formLabel} className="btn-sun mt-8">
                Demander un devis <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            {service.image ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-2xl">
                <Image src={service.image} alt={service.imageAlt ?? ""} fill loading="eager" sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
              </div>
            ) : (
              <span className="pastille-3d pastille-grande mx-auto !size-56">
                <Image src={`/icons/ic-${service.icon}.png`} alt="" width={140} height={140} unoptimized className="icone-3d size-36" />
              </span>
            )}
          </div>
        </header>

        <div className="container-x grid max-w-[76rem] gap-12 py-14 lg:grid-cols-[3fr_2fr] lg:py-20">
          <div className="space-y-4 text-lg leading-relaxed">
            {service.description.map((p) => <p key={p}>{p}</p>)}
            <h2 className="pt-6 text-2xl font-bold">{service.pointsTitle}</h2>
            <ul className="space-y-3">
              {service.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check className="mt-1 size-5 shrink-0 text-electric" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <aside className="carte-3d h-fit rounded-xl p-7">
            <h2 className="text-xl font-bold">À préparer pour votre devis</h2>
            <ul className="mt-5 space-y-3">
              {service.aPreparer.map((p) => (
                <li key={p} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-electric" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <Link href={devis} data-expertise={service.formLabel} className="btn-sun mt-7 w-full">Demander un devis</Link>
          </aside>
        </div>
      </article>

      <nav aria-label="Autres services" className="container-x max-w-[76rem] pb-16">
        <h2 className="text-2xl font-bold">Nos autres services</h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {services.filter((s) => s.slug !== slug).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-slate-300 px-5 font-semibold text-navy-950 hover:border-electric hover:text-electric">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
