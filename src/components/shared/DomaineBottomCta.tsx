import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/Animations";

interface DomaineBottomCtaProps {
  currentDomaine: "Éducation" | "Entrepreneuriat" | "Numérique";
  title: string;
  description: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
}

const DOMAINES_DATA = [
  {
    nom: "Éducation",
    href: "/education",
    desc: "Tut-Tank, ACCEENT-Elles & accompagnement scolaire",
  },
  {
    nom: "Entrepreneuriat",
    href: "/entreprenariat",
    desc: "ACCEENT Incub, ateliers & forum entrepreneurial",
  },
  {
    nom: "Numérique",
    href: "/numerique",
    desc: "Robotique WRO, coding & IA AI4GOOD",
  },
];

export default function DomaineBottomCta({
  currentDomaine,
  title,
  description,
  primaryButtonText = "Nous contacter",
  primaryButtonHref = "/contact",
}: DomaineBottomCtaProps) {
  const otherDomaines = DOMAINES_DATA.filter(
    (d) => d.nom !== currentDomaine
  );

  return (
    <section className="bg-slate-50 py-14 md:py-16 border-t border-slate-200/70">
      <div className="section-container space-y-8">
        {/* Bloc de conversion épuré */}
        <FadeIn
          delay={0.1}
          direction="up"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-primary block">
              Agir avec ACCEENT
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              {title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              asChild
              size="lg"
              className="rounded-full px-7 bg-primary text-white hover:bg-primary/90 font-semibold shadow-xs"
            >
              <Link href={primaryButtonHref}>
                <span>{primaryButtonText}</span>
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-6 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold"
            >
              <Link href="/evenements" className="inline-flex items-center gap-2">
                <CalendarDays className="size-4 text-primary" aria-hidden />
                <span>Voir nos événements</span>
              </Link>
            </Button>
          </div>
        </FadeIn>

        {/* Passerelle concise vers les autres pôles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {otherDomaines.map((domaine) => (
            <Link
              key={domaine.href}
              href={domaine.href}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 flex items-center justify-between gap-4 hover:border-primary/40 hover:shadow-xs transition-all group"
            >
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors text-base">
                  Pôle {domaine.nom}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {domaine.desc}
                </p>
              </div>
              <ArrowRight
                className="size-4 shrink-0 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
