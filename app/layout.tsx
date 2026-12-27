import type { Metadata, Viewport } from "next";
import { Courier_Prime, Poppins, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";
import { site } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const courier = Courier_Prime({ subsets: ["latin"], weight: "400", variable: "--font-courier", display: "swap" });

const title = "Panneaux solaires, forage et caméras à Abidjan | Global Services Entreprise";
const description =
  "Installation solaire, forage hydraulique à pompe solaire et vidéosurveillance solaire à Abidjan et partout en Côte d'Ivoire. Devis gratuit par WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: [
    "installation solaire Abidjan",
    "panneaux solaires Côte d'Ivoire",
    "forage hydraulique Abidjan",
    "pompe solaire Côte d'Ivoire",
    "vidéosurveillance solaire Abidjan",
    "caméra solaire 4G Côte d'Ivoire",
  ],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: site.name, locale: "fr_CI", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#001848" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CI" className={`${poppins.variable} ${inter.variable} ${courier.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <BackToTop />
      </body>
    </html>
  );
}
