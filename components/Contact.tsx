import { Mail, MapPin, PhoneCall } from "lucide-react";
import { site } from "@/lib/site";
import QuoteForm from "./QuoteForm";
import Reveal from "./Reveal";

export default function Contact({ principal = false }: { principal?: boolean }) {
  const Titre = principal ? "h1" : "h2";
  return (
    <section id="contact" className="bg-mist py-16 sm:py-20">
      <div className="container-x grid max-w-[76rem] gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1"><QuoteForm /></Reveal>
        <Reveal delay={120} className="order-1 lg:order-2">
          <Titre className="text-3xl font-bold sm:text-4xl">Contactez-nous dès aujourd&apos;hui pour votre devis gratuit !</Titre>
          <p className="mt-4 font-display text-2xl text-electric">Global Services <strong>Entreprise</strong></p>
          <p className="mt-2 font-display text-sm font-bold text-navy-950 italic">Fiable. Durable. Proche de vous.</p>
          <p className="mt-6 text-lg leading-relaxed">
            Particuliers, entreprises, exploitations agricoles ou collectivités&nbsp;: décrivez votre projet, à Abidjan comme à l&apos;intérieur du pays.
          </p>
          <div className="mt-8 space-y-4 border-t border-dotted border-navy-950/50 pt-8">
            <p>Appelez-nous ou écrivez-nous sur WhatsApp&nbsp;:</p>
            <a href={site.phoneHref} className="flex items-center gap-4 font-display text-xl font-bold text-navy-950 hover:text-electric sm:text-2xl">
              <PhoneCall className="size-7 shrink-0 text-electric" aria-hidden="true" /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 text-lg break-all text-navy-950 hover:text-electric">
              <Mail className="size-7 shrink-0 text-electric" aria-hidden="true" /> {site.email}
            </a>
            <p className="flex items-center gap-4 text-lg text-navy-950">
              <MapPin className="size-7 shrink-0 text-electric" aria-hidden="true" /> {site.city}, {site.country}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
