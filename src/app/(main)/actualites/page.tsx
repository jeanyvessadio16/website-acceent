import { createPageMetadata } from "@/lib/seo";
import { findPublishedPosts } from "@/repositories/post.repository";
import { ActualitesList } from "@/components/actualites/ActualitesList";
import { FadeIn } from "@/components/shared/Animations";
import { ArrowRight, CalendarDays, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { NewsletterSubscribeForm } from "@/components/shared/NewsletterSubscribeForm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = createPageMetadata({
  title: "Actualités & Publications — Association ACCEENT Ziguinchor",
  description:
    "Suivez l'actualité des programmes, articles, témoignages et réussites portés par l'association ACCEENT en éducation, entrepreneuriat et numérique à Ziguinchor et en Casamance.",
  path: "/actualites",
  keywords: [
    "actualités ACCEENT Ziguinchor",
    "publications ACCEENT Casamance",
    "projets association ACCEENT",
    "blog éducation Ziguinchor",
    "nouvelles entrepreneuriat Casamance",
    "activités jeunesse Ziguinchor",
    "succès ACCEENT",
  ],
});

export default async function ActualitesPage() {
  const posts = await findPublishedPosts();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Actualités", item: "/actualites" },
        ]}
      />
      <div className="min-h-screen bg-slate-50/50 pt-3 pb-10 sm:pt-4 sm:pb-12">
      <div className="section-container space-y-3 sm:space-y-4">
        {/* En-tête compact pour rendre les articles visibles dès le premier écran */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <div className="flex items-center gap-2.5">
            <span className="size-8 rounded-xl bg-[#836182]/10 border border-[#836182]/20 text-[#836182] flex items-center justify-center shrink-0">
              <Newspaper className="size-4" aria-hidden />
            </span>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
              Actualités &amp; Publications <span className="text-[#836182]">ACCEENT</span>
            </h1>
          </div>
          <Link
            href="/evenements"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#836182] transition-colors shrink-0"
          >
            <CalendarDays className="size-4 text-[#836182]" aria-hidden />
            <span>Voir nos événements</span>
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>

        {/* Liste des articles */}
        <ActualitesList posts={posts} />

        {/* Bloc Newsletter & CTA */}
        <div className="pt-6 sm:pt-8 space-y-6">
        {/* Bloc Newsletter */}
        <FadeIn direction="up" delay={0.2}>
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-lg space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#836182]">
                Newsletter communautaire
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Ne manquez aucune actualité ACCEENT
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Recevez directement par e-mail nos publications, ateliers et ouvertures de cohortes à Ziguinchor.
              </p>
            </div>
            <div className="w-full lg:max-w-lg">
              <NewsletterSubscribeForm variant="light" />
            </div>
          </div>
        </FadeIn>

        {/* ── Section d'incitation à la navigation & CTA ── */}
        <FadeIn direction="up" delay={0.25}>
          <div className="rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-white p-8 sm:p-12 text-center shadow-xs space-y-6">
            <div className="mx-auto max-w-2xl space-y-3">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <span>Passer à l&apos;action</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Envie de participer à l&apos;aventure ACCEENT ?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Que vous soyez un·e jeune porteur de projet, une étudiante, un partenaire institutionnel ou une association locale, nous avons des opportunités adaptées à vos besoins.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 bg-primary text-white hover:bg-primary/90 font-semibold shadow-xs transition-all hover:scale-[1.02]"
              >
                <Link href="/contact">
                  Nous contacter
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-7 border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold shadow-2xs hover:border-primary/50 transition-all"
              >
                <Link href="/education">
                  <span>Explorer nos programmes</span>
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-6 border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-medium shadow-2xs transition-all"
              >
                <Link href="/about">
                  <span>À propos d&apos;ACCEENT</span>
                </Link>
              </Button>
            </div>
          </div>
        </FadeIn>
        </div>
      </div>
    </div>
    </>
  );
}
