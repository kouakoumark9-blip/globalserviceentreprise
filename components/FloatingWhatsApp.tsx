import { whatsappUrl } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Contacter Global Services Entreprise sur WhatsApp" className="fixed right-4 bottom-4 z-30 grid size-15 place-items-center rounded-full border-2 border-white bg-wa text-white shadow-xl transition motion-safe:hover:scale-110 sm:right-6 sm:bottom-6">
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
