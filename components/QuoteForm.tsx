"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { expertises } from "@/lib/expertises";
import { site, whatsappUrl } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

const choices = [...expertises.map((e) => e.formLabel), "Projet combiné"];
const empty = { nom: "", email: "", telephone: "", ville: "", expertise: "", besoin: "" };

export default function QuoteForm() {
  const [values, setValues] = useState(empty);
  const [sent, setSent] = useState<{ channel: "WhatsApp" | "e-mail"; url: string } | null>(null);

  // Expertise présélectionnée quand on arrive depuis la page des expertises.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("expertise");
    if (wanted && choices.includes(wanted)) setValues((v) => ({ ...v, expertise: wanted }));
  }, []);

  const bind = (name: keyof typeof empty) => ({
    name,
    id: name,
    required: true,
    value: values[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      setSent(null);
    },
  });

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const message = [
      "Bonjour Global Services Entreprise, je souhaite un devis gratuit.",
      "",
      `Nom / Entreprise : ${values.nom.trim()}`,
      ...(values.email.trim() ? [`E-mail : ${values.email.trim()}`] : []),
      `Téléphone (WhatsApp) : ${values.telephone.trim()}`,
      `Ville / Commune : ${values.ville.trim()}`,
      `Expertise : ${values.expertise}`,
      "",
      `Besoin : ${values.besoin.trim()}`,
    ].join("\n");

    if (submitter?.value === "email") {
      const url = `mailto:${site.email}?subject=${encodeURIComponent(`Demande de devis : ${values.expertise}`)}&body=${encodeURIComponent(message)}`;
      setSent({ channel: "e-mail", url });
      window.location.href = url;
    } else {
      const url = whatsappUrl(message);
      setSent({ channel: "WhatsApp", url });
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h3 className="text-2xl font-bold">Devis gratuit et rapide</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <input {...bind("nom")} aria-label="Nom complet ou entreprise" type="text" autoComplete="name" maxLength={100} className="field !mt-0 sm:col-span-2" placeholder="Nom complet / Entreprise" />
        <input {...bind("email")} required={false} aria-label="Adresse e-mail (facultatif)" type="email" autoComplete="email" maxLength={120} className="field !mt-0 sm:col-span-2" placeholder="Adresse e-mail (facultatif)" />
        <input {...bind("telephone")} aria-label="Téléphone WhatsApp" type="tel" autoComplete="tel" inputMode="tel" pattern="\+?[0-9 .\-]{8,20}" title="Au moins 8 chiffres, par exemple 07 00 00 00 00" className="field !mt-0" placeholder="Téléphone (WhatsApp)" />
        <input {...bind("ville")} aria-label="Ville ou commune" type="text" list="communes" maxLength={80} className="field !mt-0" placeholder="Ville / Commune" />
        <datalist id="communes">
          {["Abidjan", "Cocody", "Yopougon", "Marcory", "Koumassi", "Port-Bouët", "Abobo", "Treichville", "Plateau", "Bingerville", "Anyama", "Grand-Bassam", "Intérieur du pays"].map((c) => <option key={c} value={c} />)}
        </datalist>
        <select {...bind("expertise")} aria-label="Expertise souhaitée" className="field !mt-0 sm:col-span-2">
          <option value="" disabled>Merci de choisir une expertise</option>
          {choices.map((c) => <option key={c}>{c}</option>)}
        </select>
        <textarea {...bind("besoin")} aria-label="Description du besoin" rows={5} maxLength={1200} className="field !mt-0 resize-y sm:col-span-2" placeholder="Votre message : décrivez votre besoin" />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" className="btn-sun flex-1">
          <WhatsAppIcon /> Envoyer par WhatsApp
        </button>
        <button type="submit" value="email" className="btn flex-1 border-2 border-navy-950 text-navy-950 hover:bg-mist">
          <Mail className="size-5" aria-hidden="true" /> Envoyer par e-mail
        </button>
      </div>
      <p className="mt-4 text-xs text-slate-500">Votre message s&apos;ouvre prérempli : il vous reste à appuyer sur « Envoyer ». Ce site n&apos;enregistre pas vos informations.</p>
      <p role="status" className="mt-2 text-sm font-semibold text-electric">
        {sent && (
          <>
            Rien ne s&apos;est ouvert ?{" "}
            <a href={sent.url} target="_blank" rel="noopener noreferrer" className="underline">Ouvrir {sent.channel}</a>
          </>
        )}
      </p>
    </form>
  );
}
