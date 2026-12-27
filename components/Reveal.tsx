"use client";

import { useEffect, useRef } from "react";

/** Fait apparaître son contenu au défilement. Sans JavaScript, tout reste visible. */
export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal-hidden");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.remove("reveal-hidden");
      observer.disconnect();
    }, { rootMargin: "0px 0px -40px" });
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.classList.remove("reveal-hidden");
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
