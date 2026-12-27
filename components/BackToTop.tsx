"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  return (
    <button type="button" aria-label="Revenir en haut de la page" onClick={() => window.scrollTo({ top: 0 })} className="fixed right-6 bottom-22 z-30 grid size-12 place-items-center rounded-full border-2 border-white bg-[#274b87] text-white shadow-lg hover:bg-navy-950 sm:right-8 sm:bottom-26">
      <ChevronUp aria-hidden="true" />
    </button>
  );
}
