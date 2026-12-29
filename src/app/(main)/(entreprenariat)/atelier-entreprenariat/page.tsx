import ProgrammeLayout from "@/components/layout/ProgrammeLayout";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import ProgrammeNavigationCta from "@/components/shared/ProgrammeNavigationCta";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/Animations";

export const metadata = createPageMetadata({
  title: "Ateliers d'Entrepreneuriat Pratique à Ziguinchor",
  description:
    "Participez aux ateliers d'entrepreneuriat ACCEENT à Ziguinchor : idéation, modélisation d'affaires (Business Model Canvas), structuration financière et travail en équipe.",
  path: "/atelier-entreprenariat",
  keywords: [
    "ateliers entrepreneuriat Ziguinchor",
    "formation business plan Casamance",
    "création d'entreprise jeunes Ziguinchor",
    "ateliers pratiques entrepreneuriat Sénégal",
    "modélisation de projet Santhiaba",
    "formation gestion entreprise Ziguinchor",
    "ACCEENT-Entreprenariat",
    "Entrepreneuriat"
  ],
});

export default function AtelierEntreprenariat() {
  const programme = {
    titre: "Ateliers d'Entrepreneuriat — ACCEENT",
    description:
      "Encourager l'esprit d'entreprise chez les jeunes de Ziguinchor, moments forts à revivre.",
  };

  const objectifs = [
    {
      title: "Idéation et Créativité",
      description:
        "Aider les jeunes à transformer leurs idées brutes en concepts d'entreprise viables.",
    },
    {
      title: "Structuration de Projet",
      description:
        "Apprendre à définir des objectifs clairs, un business model et une stratégie d'action.",
    },
    {
      title: "Réseautage",
      description:
        "Créer des synergies entre les différents acteurs locaux et les jeunes entrepreneurs.",
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Entrepreneuriat", item: "/entreprenariat" },
          { name: "Atelier Entrepreneuriat", item: "/atelier-entreprenariat" },
        ]}
      />
      <ProgrammeLayout
        image="/images/entreprenariat.jpeg"
        text="Programme Entrepreneuriat"
        {...programme}
      >
        {/* 1. Présentation de l'atelier */}
        <FadeIn delay={0.1} direction="up">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 sm:p-10 text-center shadow-xs">
            <span className="mb-2 text-xs font-bold uppercase tracking-wider text-primary block">
              Inspiration et Action
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              À propos des ateliers d&apos;ACCEENT
            </h2>
            <p className="mx-auto max-w-3xl text-slate-600 text-sm sm:text-base leading-relaxed">
              Cet atelier intensif est conçu pour stimuler la créativité et l&apos;innovation. Nous mettons à disposition des jeunes les outils et méthodes nécessaires pour passer de l&apos;idée à l&apos;action concrète.
            </p>
          </div>
        </FadeIn>

        {/* 2. Objectifs / Piliers */}
        <div className="space-y-8">
          <FadeIn delay={0.2} direction="down" className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
              Objectifs de la formation
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Trois piliers pour passer de l&apos;idée à la réalisation sur le terrain.
            </p>
          </FadeIn>

          <StaggerContainer delay={0.3} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {objectifs.map((obj, idx) => (
              <StaggerItem key={idx}>
                <div className="group flex flex-col items-center text-center rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs transition-all duration-200 hover:shadow-md hover:border-primary/30 h-full">
                  <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-primary/10 px-3.5 py-1 text-xs font-bold text-primary">
                    0{idx + 1}
                  </div>
                  <h3 className="mb-2 text-lg sm:text-xl font-bold text-slate-900">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {obj.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* 3. Navigation & CTA vers les pages clés */}
        <ProgrammeNavigationCta
          currentProgrammeTitle="nos Ateliers d'Entrepreneuriat"
          parentDomaine={{ nom: "Entrepreneuriat", href: "/entreprenariat" }}
          callToActionText="Vous souhaitez participer aux prochaines sessions d'ateliers, proposer un projet ou intervenir comme intervenant / mentor ? Écrivez-nous pour rejoindre la communauté."
          primaryButtonText="S'inscrire / Nous contacter"
          primaryButtonHref="/contact"
          relatedProgrammes={[
            { nom: "ACCEENT'INCUB", href: "/acceent-incub" },
            { nom: "Forum Entrepreneur", href: "/forum-entrepreneur" },
          ]}
        />
      </ProgrammeLayout>
    </>
  );
}
