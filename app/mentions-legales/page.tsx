import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales et confidentialité",
  description: `Mentions légales et politique de confidentialité de ${site.name}.`,
  alternates: { canonical: "/mentions-legales" },
};

export default function Legal() {
  const rows = [
    ["Forme juridique", site.legal.formeJuridique],
    ["RCCM", site.legal.rccm],
    ["Compte contribuable", site.legal.compteContribuable],
    ["Directeur de la publication", site.legal.directeurPublication],
    ["Hébergeur", site.legal.hebergeur],
  ].filter(([, v]) => v);

  return (
    <article className="container-x max-w-3xl pt-32 pb-20 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_p]:mt-3">
      <h1 className="text-3xl font-extrabold">Mentions légales et confidentialité</h1>
      <h2>Éditeur du site</h2>
      <p>{site.name}, {site.city}, {site.country}.<br />Téléphone : {site.phoneDisplay}<br />E-mail : {site.email}</p>
      {rows.map(([k, v]) => <p key={k}>{k} : {v}</p>)}
      <h2 id="confidentialite">Données personnelles</h2>
      <p>Le formulaire de devis ne transmet ni n&apos;enregistre rien sur ce site : il prépare un message que vous envoyez vous-même par WhatsApp ou par e-mail. Les informations que vous envoyez ainsi servent à répondre à votre demande.</p>
      <p>Conformément à la loi ivoirienne n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel, vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données en écrivant à {site.email}.</p>
      <h2>Propriété intellectuelle et crédits</h2>
      <p>Les textes et le logo de ce site sont la propriété de {site.name}. Photographies d&apos;illustration : Pexels.</p>
    </article>
  );
}
