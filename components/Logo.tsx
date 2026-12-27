import Image from "next/image";
import logo from "@/public/images/logo.png";

/** Logo officiel. Sur fond sombre (inverse), il est posé sur un cartouche blanc. */
export default function Logo({ inverse = false }: { inverse?: boolean }) {
  const image = <Image src={logo} alt="Global Services Entreprise" loading="eager" sizes="280px" className="h-8 w-auto sm:h-11 lg:h-14" />;
  return inverse ? <span className="inline-block rounded-md bg-white px-3 py-2">{image}</span> : image;
}
