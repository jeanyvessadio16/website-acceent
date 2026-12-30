import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Images, MapPin, Users } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { GALLERY_IMAGES } from "@/data/gallery-images";
import { ImageGallery } from "@/components/gallery/ImageGallery";
import { Button } from "@/components/ui/button";

export const metadata = createPageMetadata({
  title: "Notre espace — Campus ACCEENT ouvert aux jeunes, formations et révisions à Ziguinchor",
  description:
    "Découvrez le campus ACCEENT à Santhiaba (Ziguinchor) : un espace ouvert aux jeunes pour les formations, ateliers, travaux de groupe et révisions des élèves et étudiants.",
  path: "/espace",
  keywords: [
    "Notre espace ACCEENT",
    "campus ACCEENT Ziguinchor",
    "espace révision étudiants Ziguinchor",
    "salles de formation ACCEENT Santhiaba",
    "espace ouvert jeunes Casamance",
  ],
});

const HIGHLIGHTS = [
  { icon: Users, label: "Ouvert aux jeunes" },
  { icon: GraduationCap, label: "Salles de formation" },
  { icon: BookOpen, label: "Révisions élèves & étudiants" },
] as const;

export default function EspacePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Notre espace", item: "/espace" },
        ]}
      />
      <div className="min-h-screen bg-slate-50/50 pt-4 pb-12 sm:pt-5 sm:pb-16">
        <div className="section-container space-y-6">
          {/* En-tête compact axé sur la vocation du campus */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="size-8 rounded-xl bg-[#836182]/10 border border-[#836182]/20 text-[#836182] flex items-center justify-center shrink-0">
                  <Images className="size-4" aria-hidden />
                </span>
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Notre espace <span className="text-[#836182]">ACCEENT</span>
                </h1>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Situé à Santhiaba (Ziguinchor), le campus ACCEENT est un espace ouvert aux jeunes, dédié aux formations, aux rencontres et aux séances de révision pour les élèves et les étudiants.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-semibold"
                >
                  <Icon className="size-3.5 text-primary shrink-0" aria-hidden />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Galerie des espaces */}
          <ImageGallery images={GALLERY_IMAGES} />

          {/* Invitation à visiter / réviser / participer */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                <MapPin className="size-3.5" aria-hidden />
                <span>Quartier Santhiaba, Ziguinchor</span>
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-900">
                Vous souhaitez venir réviser, suivre une formation ou organiser un atelier ?
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Notre équipe accueille les élèves, étudiants et porteurs de projets tout au long de la semaine.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button
                asChild
                className="rounded-full bg-primary text-white hover:bg-primary/90 font-semibold text-xs sm:text-sm px-5 h-10"
              >
                <Link href="/contact" className="inline-flex items-center gap-1.5">
                  <span>Nous contacter</span>
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
