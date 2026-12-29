import HeaderLayout from "@/components/shared/HeaderLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { programesEntreprenariat } from "@/data/entreprenariat/programmes-entreprenariat";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd, ProgrammeJsonLd } from "@/components/seo/JsonLd";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/Animations";
import DomaineBottomCta from "@/components/shared/DomaineBottomCta";

export const metadata = createPageMetadata({
  title: "Programme Entrepreneuriat & Incubation à Ziguinchor",
  description:
    "Découvrez le pôle Entrepreneuriat d'ACCEENT à Ziguinchor : ACCEENT'INCUB, ateliers de création d'entreprise et accompagnement sur mesure des porteurs de projets en Casamance.",
  path: "/entreprenariat",
  keywords: [
    "entrepreneuriat Ziguinchor",
    "incubateur Casamance",
    "ACCEENT INCUB",
    "accompagnement startup Ziguinchor",
    "création d'entreprise Casamance",
    "ateliers entrepreneuriat Ziguinchor",
    "forum entrepreneur Ziguinchor",
    "GIE Ziguinchor",
    "économie sociale et solidaire Sénégal",
    "financement projet jeune Ziguinchor",
  ],
});

export default function Entreprenariat() {
  return (
    <>
      <ProgrammeJsonLd
        name="Programme Entrepreneuriat ACCEENT"
        description="Incubation, ateliers pratiques et accompagnement des porteurs de projet en Casamance, Sénégal."
        url="/entreprenariat"
        domaine="Entrepreneuriat"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Entrepreneuriat", item: "/entreprenariat" },
        ]}
      />
      <HeaderLayout
        text="Domaine"
        title="Entrepreneuriat — ACCEENT"
        description="Accompagnement, incubation et développement d'initiatives économiques durablement ancrées dans les territoires."
        bgImage="/images/entreprenariat-eco.jpeg"
        highlights={[
          {
            label: "Programmes d'action",
            value: `${programesEntreprenariat.length}`,
          },
          { label: "Public cible", value: "Jeunes & GIE" },
          { label: "Ancrage", value: "Économie Locale & Solidaire" },
        ]}
      >
        <section className="bg-white py-14 md:py-16">
          <div className="section-container">
            <FadeIn className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-3">
                Les programmes d&apos;entrepreneuriat d&apos;ACCEENT
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Nous accompagnons les porteurs de projets et les acteurs locaux pour créer des initiatives viables et durables.
              </p>
            </FadeIn>

            <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
              {programesEntreprenariat.map((programme) => (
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
                        Programme entrepreneuriat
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

      </HeaderLayout>

      <section className="py-14 md:py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <FadeIn delay={0.1} direction="right" className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                Ancrage local
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                Notre engagement culturel
              </h2>
              <h3 className="text-lg font-bold text-slate-800 pt-1">
                Carnaval de Santhiaba
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                ACCEENT joue un rôle clé dans la promotion de la culture comme
                levier de développement durable. Elle est notamment partenaire
                central du Carnaval de Santhiaba, un événement qui célèbre la
                diversité culturelle et l&apos;identité locale. À travers ce
                carnaval, l&apos;organisation réunit divers acteurs culturels et
                institutionnels pour discuter du rôle de la culture dans le
                développement des territoires.
              </p>
            </FadeIn>
            <FadeIn delay={0.15} direction="left" className="flex justify-center">
              <div className="relative h-[280px] sm:h-[320px] w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <Image
                  src="/images/canavalSanthiaba.jpeg"
                  alt="Carnaval Santhiaba"
                  fill
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Navigation & CTA vers les pages clés */}
      <DomaineBottomCta
        currentDomaine="Entrepreneuriat"
        title="Transformez vos idées en projets viables et durables"
        description="Nos programmes d'entrepreneuriat s'adressent à celles et ceux qui veulent innover, créer de la valeur et dynamiser l'économie locale de Ziguinchor et de la Casamance."
        primaryButtonText="Nous contacter"
        primaryButtonHref="/contact"
      />
    </>
  );
}
