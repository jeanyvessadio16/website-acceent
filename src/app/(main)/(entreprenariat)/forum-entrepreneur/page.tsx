import HeaderLayout from "@/components/shared/HeaderLayout";
import { createPageMetadata } from "@/lib/seo";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { MessagesSquare, Mic } from "lucide-react";
import ProgrammeNavigationCta from "@/components/shared/ProgrammeNavigationCta";

export const metadata = createPageMetadata({
  title: "Forum des Entrepreneurs & Acteurs Locaux de Ziguinchor",
  description:
    "Le Forum des entrepreneurs ACCEENT à Ziguinchor rassemble créateurs de projets, mentors, décideurs et investisseurs pour dynamiser l'économie et l'innovation en Casamance.",
  path: "/forum-entrepreneur",
  keywords: [
    "forum entrepreneur Ziguinchor",
    "forum acteurs locaux Casamance",
    "networking entrepreneuriat Ziguinchor",
    "événement économique Ziguinchor",
    "salon entrepreneuriat Casamance",
    "rencontres entrepreneurs Sénégal",
    "développement local Casamance",
  ],
});

export default function ForumEntrepreneur() {
  const programme = {
    title: "Forum des Entrepreneurs — ACCEENT",
    description:
      "Rencontres et échanges autour du développement local à Ziguinchor. Un espace unique pour connecter les innovateurs et les décideurs.",
    text: "Événement Annuel",
    bgImage: "/images/forum.jpeg",
  };

  const activities = [
    {
      icon: Mic,
      title: "Conférences Inspirantes",
      description:
        "Des leaders locaux partagent leurs visions et expériences sur les enjeux économiques de la région.",
    },
    {
      icon: MessagesSquare,
      title: "Tables Rondes",
      description:
        "Débats interactifs sur les thématiques clés : agriculture, numérique, énergie durable et emploi des jeunes.",
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Entrepreneuriat", item: "/entreprenariat" },
          { name: "Forum des Entrepreneurs", item: "/forum-entrepreneur" },
        ]}
      />
      <HeaderLayout {...programme}>
        <section className="py-12 md:py-16 bg-white">
          <div className="section-container space-y-10">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">
                Temps forts
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950">
                Au programme du Forum ACCEENT
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Le Forum est conçu pour maximiser les opportunités de
                collaboration et mettre en lumière les solutions locales.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {activities.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 shadow-xs transition-all duration-200 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ProgrammeNavigationCta
              currentProgrammeTitle="le Forum des Entrepreneurs & Acteurs Locaux"
              parentDomaine={{ nom: "Entrepreneuriat", href: "/entreprenariat" }}
              callToActionText="Ensemble, construisons l'avenir économique de Ziguinchor. Rejoignez-nous lors de la prochaine édition pour faire entendre votre voix, pitcher votre projet ou nouer des partenariats stratégiques."
              primaryButtonText="Participer / Nous contacter"
              primaryButtonHref="/contact"
              relatedProgrammes={[
                { nom: "ACCEENT'INCUB", href: "/acceent-incub" },
                { nom: "Atelier Entrepreneuriat", href: "/atelier-entreprenariat" },
              ]}
            />
          </div>
        </section>
      </HeaderLayout>
    </>
  );
}
