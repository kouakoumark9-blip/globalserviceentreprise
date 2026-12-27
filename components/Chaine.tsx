"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

const etapes = [
  { icon: "installer", title: "Installer", text: "Pose, raccordement et mise en service de vos panneaux, pompes et caméras, avec vérification avant remise." },
  { icon: "maintenir", title: "Maintenir", text: "Entretien préventif et dépannage pour limiter les arrêts et prolonger la durée de vie de vos équipements." },
  { icon: "controler", title: "Contrôler", text: "Essais et mesures pour vérifier la production électrique, le débit d'eau et l'image de vos caméras." },
  { icon: "equiper", title: "Équiper", text: "Sélection de matériel fiable, compatible et adapté à votre terrain, à votre consommation et à votre budget." },
];

export default function Chaine() {
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const el = track.current!;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.round((el.scrollLeft / max) * 100) : 0);
  };

  // Défilement automatique, suspendu au survol, au clavier, au toucher et si les animations sont réduites.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const el = track.current;
      if (!el || paused.current) return;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      const step = el.firstElementChild!.getBoundingClientRect().width + 24;
      el.scrollTo({ left: end ? 0 : el.scrollLeft + step, behavior: "smooth" });
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <section id="methode" className="py-16 sm:py-20">
      <div className="container-x max-w-[76rem]">
        <SectionHeading eyebrow="De l'étude à la maintenance, un accompagnement complet" title="Ce que nous faisons" />

        <div onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume} onTouchStart={pause}>
          <ul ref={track} data-chaine onScroll={onScroll} className="mt-8 flex scroll-px-1 px-1 pt-4 pb-9 [perspective:1100px] snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none]">
            {etapes.map(({ icon, title, text }) => (
              <li key={title} className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
                <div className="flex h-full flex-col items-center carte-3d rounded-xl px-7 pt-10 pb-10 text-center">
                  <span className="pastille-3d pastille-grande">
                    <Image src={`/icons/ic-${icon}.png`} alt="" width={112} height={112} unoptimized className="icone-3d size-22" />
                  </span>
                  <h3 className="mt-9 text-xl font-bold">{title}</h3>
                  <p className="mt-3 mb-8 leading-relaxed">{text}</p>
                  <Link href={`/services/${icon}`} aria-label={`En savoir plus : ${title.toLowerCase()}`} className="mt-auto grid h-11 w-24 place-items-center bouton-3d rounded-md bg-navy-950 text-sun hover:bg-sun hover:text-navy-950">
                    <ArrowRight className="size-6" strokeWidth={1.25} aria-hidden="true" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <input
            type="range" min={0} max={100} value={progress} aria-label="Faire défiler les cartes"
            className="barre-defilement mt-3"
            onChange={(e) => {
              const el = track.current!;
              const value = Number(e.target.value);
              setProgress(value);
              el.style.scrollSnapType = "none";
              el.scrollLeft = (value / 100) * (el.scrollWidth - el.clientWidth);
            }}
            onPointerUp={() => { track.current!.style.scrollSnapType = ""; }}
          />
        </div>
      </div>
    </section>
  );
}
