"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  // Les pages de service restent rattachées au menu « Nos Expertises ».
  const pathname = path.startsWith("/services/") ? "/expertises" : path;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const color = (href: string) => (pathname === href ? "text-electric" : "text-slate-600 hover:text-electric");

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="container-x flex h-20 max-w-[90rem] items-center justify-between gap-3 lg:h-26">
        <Link href="/" aria-label="Global Services Entreprise, accueil" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="flex items-center gap-2 xl:gap-8">
          <nav aria-label="Navigation principale" className="hidden items-center gap-6 xl:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined} className={`font-display text-sm font-medium whitespace-nowrap transition ${color(l.href)}`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" className="btn-sun hidden whitespace-nowrap sm:inline-flex">Demander un devis</Link>
          <button type="button" className="grid size-12 place-items-center text-navy-950 xl:hidden" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-200 bg-white xl:hidden">
          <div className="container-x flex flex-col py-3">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`border-b border-slate-100 py-3.5 font-display font-medium ${color(l.href)}`}>
                {l.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-sun mt-4 mb-2">Demander un devis</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
