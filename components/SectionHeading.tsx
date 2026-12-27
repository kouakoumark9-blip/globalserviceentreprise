import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, children, inverse = false, principal = false }: { eyebrow: string; title: string; children?: React.ReactNode; inverse?: boolean; principal?: boolean }) {
  const Titre = principal ? "h1" : "h2";
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className={`font-display text-sm font-semibold ${inverse ? "text-sun-light" : "text-electric"}`}>{eyebrow}</p>
      <Titre className={`mt-3 text-3xl font-bold sm:text-4xl ${inverse ? "!text-white" : ""}`}>{title}</Titre>
      {children && <p className={`mt-4 text-lg ${inverse ? "text-slate-300" : ""}`}>{children}</p>}
    </Reveal>
  );
}
