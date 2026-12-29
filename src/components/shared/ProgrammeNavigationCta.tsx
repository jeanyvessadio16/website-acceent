import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/shared/Animations";

interface RelatedProgramme {
  nom: string;
  href: string;
  description?: string;
}

interface ProgrammeNavigationCtaProps {
  currentProgrammeTitle: string;
  parentDomaine: {
    nom: string;
    href: string;
  };
  callToActionText: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  relatedProgrammes?: RelatedProgramme[];
}

const ALL_DOMAINES = [
  { nom: "Éducation", href: "/education" },
  { nom: "Entrepreneuriat", href: "/entreprenariat" },
  { nom: "Numérique", href: "/numerique" },
];

export default function ProgrammeNavigationCta({
  currentProgrammeTitle,
  parentDomaine,
  callToActionText,
  primaryButtonText = "Nous contacter",
  primaryButtonHref = "/contact",
  relatedProgrammes = [],
}: ProgrammeNavigationCtaProps) {
  const otherDomaines = ALL_DOMAINES.filter(
    (d) => d.href !== parentDomaine.href
  );

  return (
    <FadeIn delay={0.2} direction="up" className="w-full pt-4 border-t border-slate-200/80 space-y-6">
      {/* Bloc d'action essentiel */}
      <div className="rounded-2xl border border-primary/20 bg-slate-50 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-primary block">
            Passez à l&apos;action
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Intéressé·e par {currentProgrammeTitle} ?
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {callToActionText}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Button
            asChild
            size="lg"
            className="rounded-full px-6 bg-primary text-white hover:bg-primary/90 font-semibold shadow-xs"
          >
            <Link href={primaryButtonHref}>
              <span>{primaryButtonText}</span>
            </Link>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-5 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold"
          >
            <Link href={parentDomaine.href} className="inline-flex items-center gap-1.5">
              <ArrowLeft className="size-4" aria-hidden />
              <span>Pôle {parentDomaine.nom}</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Navigation croisée compacte */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        {relatedProgrammes.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold uppercase tracking-wider text-slate-500 mr-1">
              Même pôle :
            </span>
            {relatedProgrammes.map((prog) => (
              <Link
                key={prog.href}
                href={prog.href}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
              >
                {prog.nom}
              </Link>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold uppercase tracking-wider text-slate-500 mr-1">
            Explorer aussi :
          </span>
          {otherDomaines.map((dom) => (
            <Link
              key={dom.href}
              href={dom.href}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
            >
              {dom.nom}
            </Link>
          ))}
          <Link
            href="/evenements"
            className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors"
          >
            Événements
          </Link>
        </div>
      </div>
    </FadeIn>
  );
}
