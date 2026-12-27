import Hero from "@/components/Hero";
import Quality from "@/components/Quality";
import Chaine from "@/components/Chaine";
import Expertises from "@/components/Expertises";
import WhyUs from "@/components/WhyUs";
import VideoBand from "@/components/VideoBand";
import Contact from "@/components/Contact";
import { expertises } from "@/lib/expertises";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  slogan: site.slogan,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/hero.jpg`,
  telephone: "+2250757090637",
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CI" },
  areaServed: [{ "@type": "City", name: "Abidjan" }, { "@type": "Country", name: "Côte d'Ivoire" }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Nos expertises",
    itemListElement: expertises.map((e) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: e.title, description: e.tagline },
    })),
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <Expertises />
      <Chaine />
      <WhyUs />
      <VideoBand />
      <Quality />
      <Contact />
    </>
  );
}
