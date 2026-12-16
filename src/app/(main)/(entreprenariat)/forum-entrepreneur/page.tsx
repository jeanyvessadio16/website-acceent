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
        <section className="section-padding bg-slate-50/50 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 top-12 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-secondary/5 blur-3xl" />
          </div>

          <div className="section-container relative z-10">
            <div className="mb-12 text-center">
              <h2 className="text-fluid-h2 text-primary mb-4">
                Au programme du Forum ACCEENT
              </h2>
              <p className="text-fluid-p text-slate-600 max-w-2xl mx-auto">
                Le Forum est conçu pour maximiser les opportunités de
                collaboration et mettre en lumière les solutions locales.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
              {activities.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative flex gap-5 overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-fluid-h3 text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-fluid-p text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16">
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
          </div>
        </section>
      </HeaderLayout>
    </>
  );
}
