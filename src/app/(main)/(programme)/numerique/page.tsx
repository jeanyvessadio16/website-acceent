import HeaderLayout from "@/components/shared/HeaderLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { programesNumerique } from "@/data/numerique/programmes-numerique";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/Animations";
import DomaineBottomCta from "@/components/shared/DomaineBottomCta";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, ProgrammeJsonLd } from "@/components/seo/JsonLd";

export const metadata = createPageMetadata({
  title: "Programme Numérique, Coding & Robotique à Ziguinchor",
  description:
    "Découvrez le pôle Numérique d'ACCEENT à Ziguinchor : initiation à la programmation, robotique WRO Sénégal, intelligence artificielle AI4GOOD et inclusion digitale des jeunes et des femmes en Casamance.",
  path: "/numerique",
  keywords: [
    "numérique Ziguinchor",
    "formation digitale Casamance",
    "robotique jeunes Sénégal",
    "World Robot Olympiad Casamance",
    "WRO Sénégal Ziguinchor",
    "AI4GOOD Ziguinchor",
    "initiation au code Ziguinchor",
    "formation IA jeunes Sénégal",
    "STEM Sénégal",
    "inclusion numérique femmes Ziguinchor",
  ],
});

export default function Numerique() {
  return (
    <>
      <ProgrammeJsonLd
        name="Programme Numérique ACCEENT"
        description="Formations au numérique, robotique WRO, intelligence artificielle AI4Good et inclusion digitale à Ziguinchor, Casamance."
        url="/numerique"
        domaine="Numérique"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Numérique", item: "/numerique" },
        ]}
      />
      <HeaderLayout
        text="Domaine"
        title="Numérique — ACCEENT"
        description="Nos programmes numériques développent les compétences, renforcent la confiance et favorisent l'inclusion digitale des jeunes et des femmes en Casamance."
        bgImage="/images/WRO.webp"
        highlights={[
          {
            label: "Programmes actifs",
            value: `${programesNumerique.length}`,
          },
          { label: "Public cible", value: "Jeunes & Femmes" },
          { label: "Spécialités", value: "Robotique, IA & Digital" },
        ]}
      >
        <section className="bg-white py-14 md:py-16">
          <div className="section-container">
            <FadeIn className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                Les programmes numériques d&apos;ACCEENT
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Nous accompagnons les jeunes et les femmes vers l&apos;autonomie avec des parcours pédagogiques modernes et adaptés à leur réalité.
              </p>
            </FadeIn>

            <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
              {programesNumerique.map((programme) => (
                <StaggerItem key={programme.id}>
                  <Card className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-0 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-primary/40 h-full flex flex-col">
                    <CardHeader className="p-0">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                        <Image
                          src={programme.image}
                          alt={programme.nom}
                          fill
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <span className="mb-2 text-[11px] font-bold uppercase tracking-wider text-primary">
                        Programme numérique
                      </span>
                      <CardTitle className="text-xl font-bold text-slate-950">
                        {programme.nom}
                      </CardTitle>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-grow">
                        {programme.description}
                      </p>
                      <Button asChild className="mt-5 rounded-full w-fit bg-primary text-white hover:bg-primary/90">
                        <Link href={programme.page}>
                          En savoir plus &rarr;
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        <section className="py-10 bg-slate-50 border-t border-slate-200/70">
          <div className="section-container">
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 max-w-3xl mx-auto text-center">
              ACCEENT organise des formations au numérique destinées aux jeunes
              et aux Groupements d&apos;Intérêt Économique (GIE) de la région de
              Ziguinchor. Ces sessions permettent d&apos;initier les jeunes aux
              outils numériques tout en renforçant les compétences en gestion
              financière des GIE.
            </p>
          </div>
        </section>
      </HeaderLayout>

      <DomaineBottomCta
        currentDomaine="Numérique"
        title="Le numérique au service de l'inclusion et de l'innovation"
        description="Nos actions numériques vous forment aux compétences d'avenir (coding, robotique, IA responsable) et vous ouvrent de nouvelles opportunités professionnelles et créatives."
        primaryButtonText="Nous contacter"
        primaryButtonHref="/contact"
      />
    </>
  );
}
