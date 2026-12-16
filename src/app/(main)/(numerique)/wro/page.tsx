import ProgrammeLayout from "@/components/layout/ProgrammeLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { wroAction } from "@/data/numerique/wroAction";
import { wroGalerie } from "@/data/numerique/wro-galerie";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import ProgrammeNavigationCta from "@/components/shared/ProgrammeNavigationCta";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/Animations";

export const metadata = createPageMetadata({
  title: "WRO Sénégal — World Robot Olympiad & Robotique à Ziguinchor",
  description:
    "Programme World Robot Olympiad (WRO) à Ziguinchor par ACCEENT : ateliers de robotique éducative, programmation, construction de robots et compétition pour les jeunes en Casamance.",
  path: "/wro",
  keywords: [
    "World Robot Olympiad Sénégal",
    "WRO Sénégal Ziguinchor",
    "robotique jeunes Ziguinchor",
    "compétition robotique Casamance",
    "programmation visuelle collège lycée Ziguinchor",
    "ateliers robotique ACCEENT",
    "STEM et sciences Sénégal",
    "innovation technologique jeunes Casamance",
  ],
});

export default function WROPage() {
  const programme = {
    titre: "WRO Sénégal — Robotique avec ACCEENT",
    description:
      "Compétition internationale WRO, ateliers d'initiation et challenges locaux à Ziguinchor. Apprendre à programmer, construire, collaborer… et s'amuser.",
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Numérique", item: "/numerique" },
          { name: "WRO Robotique", item: "/wro" },
        ]}
      />
      <ProgrammeLayout
      image="/images/WRO.webp"
      text="Programme Numérique"
      {...programme}
    >
      {/* 1. Présentation du programme */}
      <FadeIn delay={0.1} direction="up">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10 md:p-12 text-center shadow-xs space-y-4">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            STEM & Robotique
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
            World Robot Olympiad (WRO)
          </h2>
          <p className="mx-auto max-w-3xl text-slate-600 text-base sm:text-lg leading-relaxed">
            Une compétition de robotique véritablement mondiale dédiée à la science, à la technologie et à l&apos;éducation. Notre mission est d&apos;aider les jeunes à développer leur créativité et leur capacité à résoudre des problèmes de manière ludique et stimulante.
          </p>
          <p className="mx-auto max-w-3xl text-slate-600 text-sm sm:text-base leading-relaxed">
            Nous organisons des concours de robotique dans quatre catégories différentes pour les élèves de 8 à 19 ans. Dans notre catégorie Futurs Ingénieurs, les étudiants peuvent avoir jusqu&apos;à 22 ans. L&apos;Association World Robot Olympiad™ promeut la robotique dans l&apos;enseignement des STEM à travers le monde.
          </p>
        </div>
      </FadeIn>

      {/* 2. Actions WRO */}
      <div className="space-y-8">
        <FadeIn delay={0.2} direction="down" className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
            Nos actions à ACCEENT
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Découvrez les actions menées par ACCEENT dans le domaine de la robotique à Ziguinchor.
          </p>
        </FadeIn>

        <StaggerContainer delay={0.3} className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {wroAction.map((item) => (
            <StaggerItem key={item.id}>
              <Card className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md h-full flex flex-col p-0">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      alt={item.nom}
                      fill
                      src={item.image}
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <CardTitle className="text-primary text-lg font-bold mb-2">
                    {item.nom}
                  </CardTitle>
                  <CardDescription className="text-slate-600 text-sm leading-relaxed flex-grow">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* 3. Galerie photos WRO */}
      <FadeIn delay={0.35} direction="up">
        <div className="space-y-6">
          <div className="text-center sm:text-left">
            <span className="inline-flex rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-2">
              En images
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Galerie des ateliers et compétitions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mt-1">
              Retour en images sur les ateliers d&apos;apprentissage, les sessions de mentorat et les défis robotiques de nos jeunes champions.
            </p>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wroGalerie.map((photo) => (
              <StaggerItem key={photo.id}>
                <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-xs transition-all duration-300 hover:shadow-md">
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  {photo.caption && (
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                      <span className="text-xs sm:text-sm font-semibold text-white leading-tight">
                        {photo.caption}
                      </span>
                    </div>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </FadeIn>

      {/* 4. Navigation & CTA vers les pages clés */}
      <ProgrammeNavigationCta
        currentProgrammeTitle="la Robotique WRO Sénégal"
        parentDomaine={{ nom: "Numérique", href: "/numerique" }}
        callToActionText="Vous souhaitez inscrire une équipe de jeunes aux compétitions de robotique, équiper nos laboratoires ou intervenir comme mentor technique à Ziguinchor ? Contactez notre équipe."
        primaryButtonText="Nous contacter"
        primaryButtonHref="/contact"
        relatedProgrammes={[
          { nom: "AI4Good Festival", href: "/ai4good" },
        ]}
      />
    </ProgrammeLayout>
    </>
  );
}
