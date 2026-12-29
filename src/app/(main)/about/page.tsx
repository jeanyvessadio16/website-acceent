import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/Animations";
import { equipeAcceent } from "@/data/list-equipe-acceent";

export const metadata = createPageMetadata({
  title: "À Propos d'ACCEENT — Notre Mission, Équipe et Histoire à Ziguinchor",
  description:
    "Découvrez l'association ACCEENT à Ziguinchor (Santhiaba) : notre vision, nos valeurs, l'équipe dirigeante et nos actions pour l'éducation, l'entrepreneuriat et le numérique en Casamance.",
  path: "/about",
  keywords: [
    "association ACCEENT Ziguinchor",
    "équipe ACCEENT Santhiaba",
    "histoire ACCEENT Casamance",
    "ONG développement Ziguinchor",
    "mission éducative Ziguinchor",
    "inclusion numérique jeunes filles Casamance",
    "valeurs association Sénégal",
    "bénévoles Ziguinchor",
  ],
});

export default function About() {
  const values = [
    {
      title: "Impact local",
      description:
        "Chaque initiative est conçue avec les acteurs du territoire pour répondre à des besoins réels de la communauté de Ziguinchor.",
    },
    {
      title: "Inclusion",
      description:
        "Nos programmes donnent une place centrale aux jeunes et aux femmes pour créer des opportunités d'autonomie durables.",
    },
    {
      title: "Innovation utile",
      description:
        "Nous utilisons le numérique comme levier concret d'apprentissage, d'insertion professionnelle et d'entrepreneuriat.",
    },
  ];

  const pillars = [
    { title: "Éducation", href: "/education" },
    { title: "Entrepreneuriat", href: "/entreprenariat" },
    { title: "Numérique", href: "/numerique" },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "À Propos", item: "/about" },
        ]}
      />
      <div className="min-h-screen bg-slate-50">
        {/* 1. HERO SECTION */}
        <section
          className="relative w-full min-h-[300px] sm:min-h-[360px] flex flex-col justify-center items-start overflow-hidden bg-slate-950 py-12 sm:py-16"
          aria-labelledby="hero-heading"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/campus.jpeg"
              alt="L'équipe ACCEENT à Ziguinchor"
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/55"
          />

          <div className="relative section-container z-10 flex flex-col items-start justify-center text-left text-white space-y-4">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e6cfe5]">
              Association — Ziguinchor, Sénégal
            </span>

            <h1 id="hero-heading" className="max-w-3xl text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight">
              À propos d&apos;ACCEENT
            </h1>

            <p className="max-w-2xl text-slate-200 text-sm sm:text-base leading-relaxed">
              ACCEENT (Action pour la Contribution Collective pour l&apos;Éducation, l&apos;Entrepreneuriat et le Numérique des Territoires) est une association sénégalaise basée à Ziguinchor qui accompagne la jeunesse et les femmes vers l&apos;autonomie et le développement local durable.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                asChild
                size="default"
                className="rounded-full px-6 bg-primary text-white hover:bg-primary/90 font-semibold text-xs sm:text-sm h-10"
              >
                <Link href="/contact">
                  Nous contacter
                </Link>
              </Button>
              <Button
                asChild
                size="default"
                className="rounded-full px-6 bg-white/10 text-white hover:bg-white/20 border border-white/25 backdrop-blur-md font-semibold text-xs sm:text-sm h-10 transition-colors"
              >
                <Link href="#histoire">
                  Notre histoire
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* 2. NOTRE HISTOIRE & ANCRAGE */}
        <section className="py-14 md:py-20 bg-white" id="histoire">
          <div className="section-container">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <FadeIn delay={0.2} direction="right" className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200">
                  <Image
                    src="/images/aboutacceent.jpeg"
                    alt="L'équipe ACCEENT en action"
                    width={800}
                    height={533}
                    className="w-full h-[340px] md:h-[400px] object-cover"
                  />
                </div>
              </FadeIn>

              <FadeIn delay={0.3} direction="left" className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary block mb-2">
                    Notre Histoire
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                    Au cœur de Ziguinchor
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed mb-4">
                    Basée à Ziguinchor (quartier Santhiaba), l&apos;association ACCEENT s&apos;investit dans l&apos;éducation, l&apos;entrepreneuriat, le numérique et le développement durable. Son action repose sur un ancrage territorial fort pour impulser un changement social inclusif et pérenne.
                  </p>
                  <p className="text-base text-slate-600 leading-relaxed">
                    ACCEENT forme et accompagne les jeunes dans le numérique et l&apos;entrepreneuriat, tout en renforçant les capacités des GIE locaux en gestion administrative et financière grâce à des initiatives ciblées comme le projet <strong>YEAH</strong>.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <span className="text-sm font-bold text-slate-900 mb-3 block">
                    Nos 3 domaines d&apos;intervention :
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {pillars.map((pillar) => (
                      <Link
                        key={pillar.title}
                        href={pillar.href}
                        className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-primary hover:text-white hover:border-primary transition-colors"
                      >
                        {pillar.title} &rarr;
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 3. MISSION & VISION */}
        <section className="py-14 md:py-20 bg-slate-900 text-white">
          <div className="section-container">
            <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
              <StaggerItem>
                <div className="h-full p-8 rounded-2xl border border-white/10 bg-slate-800/80 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Orientation
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Notre mission
                    </h2>
                    <p className="text-base text-slate-300 leading-relaxed font-normal">
                      ACCEENT s&apos;engage à autonomiser les populations locales, en particulier les jeunes et les femmes, en leur fournissant des outils, des ressources et des compétences adaptés pour relever les défis socio-économiques. L&apos;organisation conçoit et met en œuvre des solutions concrètes et contextualisées visant à améliorer durablement les conditions de vie des communautés.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="h-full p-8 rounded-2xl border border-white/10 bg-slate-800/80 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Perspectives
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Notre vision
                    </h2>
                    <p className="text-base text-slate-300 leading-relaxed font-normal">
                      ACCEENT aspire à bâtir des communautés où les bénéficiaires deviennent de véritables acteurs du changement, capables de participer activement au développement de leur territoire. L&apos;organisation imagine un avenir dans lequel les populations locales disposent des compétences et de l&apos;autonomie nécessaires pour conduire leur propre progrès social.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>

        {/* 4. NOS VALEURS */}
        <section className="py-14 md:py-20 bg-slate-50 border-b border-slate-200/70">
          <div className="section-container">
            <FadeIn className="mb-10 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Principes directeurs
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 mt-1 mb-2">
                Nos valeurs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Trois piliers fondamentaux guident l&apos;ensemble de nos projets et partenariats.
              </p>
            </FadeIn>

            <StaggerContainer className="grid gap-6 md:grid-cols-3">
              {values.map((value, idx) => (
                <StaggerItem key={value.title}>
                  <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                        0{idx + 1}
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {value.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 5. NOTRE ÉQUIPE */}
        <section className="py-14 md:py-20 bg-white" id="equipe">
          <div className="section-container">
            <FadeIn className="max-w-2xl mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Organisation
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight mt-1 mb-2">
                Notre Équipe
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Les membres engagés qui coordonnent, forment et accompagnent au quotidien les activités d&apos;ACCEENT.
              </p>
            </FadeIn>

            <StaggerContainer className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {equipeAcceent.map((member) => (
                <StaggerItem key={member.id}>
                  <Card className="flex flex-col h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs">
                    <div className="aspect-[4/5] w-full relative overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={member.photoProphile}
                        alt={member.nomComplet}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="pt-3.5 pb-1.5 px-1 flex flex-col flex-grow justify-between text-center">
                      <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                        {member.nomComplet}
                      </h3>
                      <p className="text-xs font-medium text-primary leading-normal">
                        {member.role}
                      </p>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* 6. CALL TO ACTION & NAVIGATION */}
        <section className="py-14 md:py-16 bg-slate-50 border-t border-slate-200/70">
          <FadeIn delay={0.15} direction="up" className="section-container text-center">
            <div className="rounded-2xl bg-slate-900 px-6 py-10 md:px-12 md:py-12 text-white shadow-sm relative overflow-hidden">
              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e6cfe5] mb-3">
                  Passez à l&apos;action
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                  Envie d&apos;échanger ou de vous investir avec nous ?
                </h2>
                <p className="text-sm sm:text-base text-slate-300 mb-7 leading-relaxed">
                  Rejoignez nos programmes à Ziguinchor, devenez bénévole ou partenaire, ou écrivez-nous pour toute question.
                </p>
                <div className="flex flex-wrap gap-3 justify-center items-center">
                  <Button asChild size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 font-semibold px-7">
                    <Link href="/contact">
                      Nous contacter
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold px-7">
                    <Link href="/education">
                      Découvrir nos programmes
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white font-medium px-6">
                    <Link href="/evenements">
                      Nos événements
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </>
  );
}
