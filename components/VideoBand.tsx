"use client";

import { useEffect, useRef } from "react";

/** Vidéo lue sans le son quand elle est à l'écran ; le visiteur peut activer le son. */
export default function VideoBand() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  return (
    <section aria-label="Vidéo de présentation" className="pb-16 sm:pb-20">
      <div className="container-x max-w-[60rem]">
        <video ref={video} src="/videos/technicien.mp4" poster="/images/video-poster.jpg" controls loop muted playsInline preload="metadata" className="aspect-video w-full rounded-xl bg-navy-950 shadow-2xl">
          Votre navigateur ne lit pas cette vidéo.
        </video>
      </div>
    </section>
  );
}
