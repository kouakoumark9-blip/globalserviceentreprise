import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/logo-blanc.png";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#274b87] pb-24 text-sm text-white sm:pb-0">
      <div className="container-x flex max-w-[76rem] flex-col items-center lg:max-[1399px]:!pr-24 gap-7 py-10 text-center lg:flex-row lg:justify-between lg:gap-6 lg:text-left">
        <Link href="/">
          <Image src={logo} alt={site.name} sizes="240px" className="h-12 w-auto" />
        </Link>
        <nav aria-label="Pied de page">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-left font-semibold sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-2">
            {navLinks.map((l) => <li key={l.href}><Link href={l.href} className="whitespace-nowrap hover:text-sun-light">{l.label}</Link></li>)}
          </ul>
        </nav>
        <a href={site.phoneHref} className="font-semibold whitespace-nowrap hover:text-sun-light">{site.phoneDisplay}</a>
        <div className="space-y-1">
          <a href={`mailto:${site.email}`} className="block font-semibold break-all hover:text-sun-light">{site.email}</a>
          <p className="text-blue-100">{site.city}, {site.country}</p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex max-w-[76rem] flex-col items-center lg:max-[1399px]:!pr-24 gap-3 py-5 text-center text-blue-100 lg:flex-row lg:justify-between">
          <p>© {new Date().getFullYear()} {site.name} — Tous droits réservés.</p>
          <p className="italic">{site.slogan}</p>
          <ul className="flex gap-5">
            <li><Link href="/mentions-legales" className="hover:text-sun-light">Mentions légales</Link></li>
            <li><Link href="/mentions-legales#confidentialite" className="hover:text-sun-light">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
