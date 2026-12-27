import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x pt-40 pb-28 text-center">
      <h1 className="text-3xl font-extrabold">Page introuvable</h1>
      <Link href="/" className="btn-sun mt-8">Retour à l&apos;accueil</Link>
    </div>
  );
}
