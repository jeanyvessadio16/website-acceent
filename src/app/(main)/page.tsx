import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  TrendingUp,
  MapPin,
  Mail,
  Phone,
  CalendarDays,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Partenaire from "@/components/shared/Partenaires";
import Contact from "@/components/shared/contact/Contact";
import { FAQJsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/Animations";
import { list_domaines } from "@/data/list-domaines";
import { list_actions } from "@/data/list-actions";
import { HomeActualitesSection } from "@/components/actualites/HomeActualitesSection";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";
import { findPublishedPosts } from "@/repositories/post.repository";
import {
  findActivePartners,
  findActiveTestimonials,
} from "@/repositories/showcase.repository";

// ─── SEO & ISR Cache (révalidé automatiquement lors des mutations admin) ──────

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: "ACCEENT — Association Éducation, Entrepreneuriat & Numérique à Ziguinchor (Sénégal)",
  description:
    "L'association ACCEENT (Action pour la Contribution Collective pour l'Éducation, l'Entrepreneuriat et le Numérique des Territoires) accompagne les jeunes et les femmes vers l'autonomie à Ziguinchor (Santhiaba, Casamance, Sénégal).",
  path: "/",
  keywords: [
    "ACCEENT",
    "Association ACCEENT",
    "ACCEENT Ziguinchor",
    "ACCEENT Sénégal",
    "ACCEENT Casamance",
    "ONG ACCEENT",
    "formation Ziguinchor",
    "entrepreneuriat Ziguinchor",
    "numérique Ziguinchor",
    "éducation Ziguinchor",
    "incubateur ACCEENT Incub Ziguinchor",
    "formation numérique Casamance",
    "robotique WRO Sénégal",
    "Tut-Tank soutien scolaire Ziguinchor",
    "ACCEENT4ELLES autonomisation femmes",
    "inclusion numérique filles Ziguinchor",
    "mentorat jeunes filles Sénégal",
    "développement local Casamance",
  ],
});

// ─── Données FAQ (Schema.org) ────────────────────────────────────────────────

const homeFaqs = [
  {
    question: "Qu'est-ce que l'association ACCEENT ?",
    answer:
      "ACCEENT (Action pour la Contribution Collective pour l'Éducation, l'Entrepreneuriat et le Numérique des Territoires) est une association sénégalaise basée à Ziguinchor (quartier Santhiaba). Elle accompagne les jeunes et les femmes vers l'autonomie.",
  },
  {
    question: "Quels sont les piliers d'intervention d'ACCEENT à Ziguinchor ?",
    answer:
      "ACCEENT agit à travers trois piliers majeurs : l'Éducation (accompagnement scolaire, Tut-Tank, ACCEENT4ELLES), l'Entrepreneuriat (ACCEENT Incub, ateliers et forums), et le Numérique (initiation au code, robotique WRO et intelligence artificielle).",
  },
  {
    question: "Où se situe l'association ACCEENT ?",
    answer:
      "L'association ACCEENT est située au quartier Santhiaba à Ziguinchor, en Casamance (Sénégal).",
  },
  {
    question: "Qui peut participer aux programmes d'ACCEENT ?",
    answer:
      "Les programmes s'adressent principalement aux jeunes et aux femmes de la région de Ziguinchor et de la Casamance souhaitant se former, lancer un projet ou développer des compétences numériques.",
  },
];

// ─── Icônes par domaine ──────────────────────────────────────────────────────

const domaineIcons = [BookOpen, TrendingUp, Cpu] as const;

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function Home() {
  const [posts, partners, testimonials] = await Promise.all([
    findPublishedPosts(3),
    findActivePartners(),
    findActiveTestimonials(6),
  ]);

  return (
    <>
      {/* Structured data pour la FAQ de la page d'accueil (Organization et WebSite sont dans RootLayout) */}
      <FAQJsonLd faqs={homeFaqs} />

      {/* ── 1. HERO (LCP optimisé : rendu immédiat sans délai d'opacité) ─────── */}
      <section
        aria-labelledby="hero-heading"
        className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[80dvh] lg:max-h-[760px] flex flex-col justify-center items-start overflow-hidden bg-slate-950 py-14 sm:py-16"
      >
        <Image
          src="/team/team.jpeg"
          alt="L'équipe ACCEENT en action à Ziguinchor"
          fill
          className="object-cover object-center brightness-50"
          priority
          fetchPriority="high"
          quality={80}
          sizes="100vw"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/75 to-slate-950/60"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-slate-950/45"
        />

        <div className="relative section-container z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12 text-white">
          <div className="flex flex-col items-start text-left gap-5 sm:gap-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs font-semibold text-slate-100">
              <MapPin className="size-3.5 text-[#d8b4d7]" aria-hidden />
              <span>Ziguinchor • Casamance, Sénégal</span>
            </div>

            <h1
              id="hero-heading"
              className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight drop-shadow-xs"
            >
              <span className="text-[#d8b4d7] font-extrabold">ACCEENT</span> : Éducation, Entrepreneuriat &amp; Numérique
            </h1>

            <p className="max-w-2xl text-slate-100 text-sm sm:text-base md:text-lg leading-relaxed">
              <abbr
                title="Action pour la Contribution Collective pour l'Éducation, l'Entrepreneuriat et le Numérique des Territoires"
                className="no-underline font-semibold text-white"
              >
                ACCEENT
              </abbr>{" "}
              accompagne la jeunesse et les femmes de Ziguinchor à travers des
              initiatives concrètes d&apos;éducation, d&apos;entrepreneuriat et d&apos;inclusion
              numérique pour favoriser l&apos;autonomie et le développement local durable.
            </p>

            <div className="pt-1">
              <Button
                asChild
                size="default"
                className="rounded-full px-6 sm:px-8 bg-primary text-white hover:bg-primary/90 font-semibold text-xs sm:text-sm h-10 sm:h-11 shadow-lg"
              >
                <Link href="/about" className="inline-flex items-center gap-2">
                  <span>En savoir plus</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>

            {/* Barre synthétique d'indicateurs */}
            <dl className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 mt-2 border-t border-white/15 max-w-xl w-full">
              <div>
                <dt className="text-[11px] sm:text-xs text-slate-200">Pôles d&apos;action</dt>
                <dd className="text-xl sm:text-2xl font-extrabold text-white">3</dd>
              </div>
              <div>
                <dt className="text-[11px] sm:text-xs text-slate-200">Programmes actifs</dt>
                <dd className="text-xl sm:text-2xl font-extrabold text-white">7</dd>
              </div>
              <div>
                <dt className="text-[11px] sm:text-xs text-slate-200">Ancrage local</dt>
                <dd className="text-xl sm:text-2xl font-extrabold text-[#d8b4d7]">Santhiaba</dd>
              </div>
            </dl>
          </div>

          <aside
            aria-label="Découvrir le programme YEAH"
            className="flex items-center justify-start lg:justify-end lg:self-center shrink-0"
          >
            <Button
              asChild
              size="default"
              variant="ghost"
              className="rounded-full px-6 sm:px-8 bg-[#027F7F] text-white hover:bg-[#026666] hover:text-white border border-white/20 font-semibold text-xs sm:text-sm h-11 sm:h-12 shadow-lg transition-colors"
            >
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.consortiumjeunessesenegal.org/yaakaar-jeunesse-entrepreneuriat/"
                className="inline-flex items-center gap-2"
              >
                <span>Découvrir YEAH</span>
                <ArrowRight className="size-4" aria-hidden />
              </a>
            </Button>
          </aside>
        </div>

        {/* Indicateur de scroll directement dans la section pour éviter tout chevauchement */}
        <div
          aria-hidden
          className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 pointer-events-none"
        >
          <div className="w-px h-7 bg-white/35 animate-pulse" />
        </div>
      </section>

      {/* ── 2. DOMAINES D'INTERVENTION ──────────────────────────────────────── */}
      <section
        id="domaines"
        aria-labelledby="domaines-heading"
        className="bg-white py-14 md:py-20"
      >
        <div className="section-container">
          <FadeIn delay={0.1} direction="up" className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Nos piliers
            </span>
            <h2
              id="domaines-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight mt-1 mb-3"
            >
              Les 3 domaines d&apos;intervention d&apos;ACCEENT
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Trois piliers complémentaires portés par ACCEENT pour accompagner durablement les
              parcours d&apos;apprentissage, d&apos;insertion et d&apos;initiative à Ziguinchor.
            </p>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6" delay={0.15}>
            {list_domaines.map((domaine, index) => {
              const Icon = domaineIcons[index];
              return (
                <StaggerItem key={domaine.id}>
                  <Link
                    href={domaine.page}
                    className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs h-full flex flex-col hover:shadow-md hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-300 focus:outline-hidden focus:ring-2 focus:ring-primary"
                    aria-label={`Découvrir le domaine ${domaine.nom} — ACCEENT`}
                  >
                    <article className="h-full flex flex-col">
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100 flex-shrink-0">
                        <Image
                          src={domaine.image}
                          alt={`Programme ${domaine.nom} — ACCEENT`}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div
                          aria-hidden
                          className="absolute top-3.5 left-3.5 bg-slate-950/80 backdrop-blur-xs text-white text-xs font-bold px-2.5 py-1 rounded-full"
                        >
                          0{index + 1}
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                            <Icon className="size-4" aria-hidden />
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors duration-200">
                            {domaine.nom}
                          </h3>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed flex-grow">
                          {domaine.description}
                        </p>

                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all duration-200 mt-auto pt-1">
                          Découvrir le pôle
                          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                        </span>
                      </div>
                    </article>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* ── 3. QUI SOMMES-NOUS ──────────────────────────────────────────────── */}
      <section
        aria-labelledby="presentation-heading"
        className="py-14 md:py-20 bg-slate-50 border-y border-slate-200/70"
      >
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <FadeIn delay={0.1} direction="right" className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Qui sommes-nous ?
              </span>
              <h2
                id="presentation-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight leading-tight"
              >
                ACCEENT, un ancrage territorial fort au service de Ziguinchor
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Basée au quartier Santhiaba à Ziguinchor, l&apos;association ACCEENT
                s&apos;investit dans l&apos;éducation, l&apos;entrepreneuriat et le numérique.
                Notre démarche est ancrée dans la réalité locale pour répondre aux
                besoins concrets des jeunes et des femmes.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                À travers des programmes pratiques, de l&apos;accompagnement à la création
                d&apos;activité et du renforcement de capacités, ACCEENT œuvre pour un
                développement inclusif et autonome.
              </p>

              <ul className="space-y-2 pt-1 text-sm text-slate-600" aria-label="Coordonnées ACCEENT">
                <li className="flex items-center gap-2.5">
                  <MapPin className="size-4 shrink-0 text-primary" aria-hidden />
                  Quartier Santhiaba, Ziguinchor, Sénégal
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="size-4 shrink-0 text-primary" aria-hidden />
                  <a href="mailto:info@acceent.org" className="hover:text-primary transition-colors">
                    info@acceent.org
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="size-4 shrink-0 text-primary" aria-hidden />
                  <a href="tel:+221761417070" className="hover:text-primary transition-colors">
                    +221 76 141 70 70
                  </a>
                </li>
              </ul>

              <div className="pt-2">
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-slate-300 bg-white text-slate-800 hover:border-primary/40 hover:text-primary font-semibold"
                >
                  <Link href="/about" className="inline-flex items-center gap-2">
                    En savoir plus sur ACCEENT
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.15} direction="left">
              <div className="relative h-[320px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-slate-200/80 shadow-sm">
                <Image
                  src="/images/aboutacceent.jpeg"
                  alt="L'équipe ACCEENT à Ziguinchor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 4. NOS ACTIONS SUR LE TERRAIN ───────────────────────────────────── */}
      <section
        id="actions"
        aria-labelledby="actions-heading"
        className="bg-white py-14 md:py-20"
      >
        <div className="section-container">
          <FadeIn delay={0.1} direction="up" className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Sur le terrain
            </span>
            <h2
              id="actions-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight mt-1 mb-3"
            >
              Les actions d&apos;ACCEENT sur le terrain
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Aperçu des formations, ateliers et accompagnements menés par ACCEENT
              avec les habitants et acteurs locaux de la Casamance.
            </p>
          </FadeIn>

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            delay={0.15}
          >
            {list_actions.map((action) => (
              <StaggerItem key={action.id}>
                <article className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden h-full flex flex-col shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-200">
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100 flex-shrink-0">
                    <Image
                      src={action.src}
                      alt={action.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-1">
                      {action.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {action.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.2} direction="up" className="mt-10 text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 bg-primary text-white hover:bg-primary/90 font-semibold shadow-xs"
              >
                <Link href="/evenements">
                  <span>Voir nos événements</span>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-7 border-slate-300 bg-white text-slate-800 hover:border-primary/40 hover:text-primary font-semibold"
              >
                <Link href="/contact">
                  <span>Devenir partenaire</span>
                </Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 4.5. ACTUALITÉS & PUBLICATIONS ─────────────────────────────────── */}
      <HomeActualitesSection posts={posts} />

      {/* ── 4.8. TÉMOIGNAGES ───────────────────────────────────────────────── */}
      <TestimonialsSection testimonials={testimonials} />

      {/* ── 5. PARTENAIRES ──────────────────────────────────────────────────── */}
      <section
        aria-labelledby="partenaires-heading"
        className="py-14 md:py-20 bg-white border-t border-slate-200/70"
      >
        <div className="section-container">
          <FadeIn delay={0.1} direction="up">
            <Partenaire items={partners} />
          </FadeIn>
        </div>
      </section>

      {/* ── 6. CONTACT ──────────────────────────────────────────────────────── */}
      <div id="contact-section" className="border-t border-slate-200/70">
        <Contact />
      </div>
    </>
  );
}
