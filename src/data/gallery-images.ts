export type GalleryCategory = "INTERIEURS" | "EXTERIEURS";

export interface GalleryImageItem {
  id: string;
  src: string;
  title: string;
  description: string;
  category: GalleryCategory;
}

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, string> = {
  INTERIEURS: "Espaces intérieurs",
  EXTERIEURS: "Cadre & Extérieurs",
};

export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: "espace-facade-paillote",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 13.58.47.jpeg",
    title: "Entrée principale et paillote d'accueil",
    description:
      "Un campus accueillant et ouvert aux jeunes à Santhiaba (Ziguinchor), avec sa paillote extérieure propice aux échanges et au travail collectif entre élèves et étudiants.",
    category: "EXTERIEURS",
  },
  {
    id: "espace-accueil-reception",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 15.31.33.jpeg",
    title: "Salle de formation et d'échanges",
    description:
      "Un espace modulable et chaleureux accueillant les séances de formation, le tutorat, les discussions de groupe et les révisions collectives.",
    category: "INTERIEURS",
  },
  {
    id: "espace-salon-causeries",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 15.30.15.jpeg",
    title: "Espace convivial de lecture et d'échanges",
    description:
      "Un coin ouvert avec nattes et poufs où les jeunes, élèves et étudiants peuvent lire, réviser et partager leurs idées dans une atmosphère conviviale.",
    category: "INTERIEURS",
  },
  {
    id: "espace-grande-salle",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 13.58.43.jpeg",
    title: "Grande salle polyvalente et d'ateliers",
    description:
      "Une salle lumineuse dédiée aux formations, conférences, ateliers pratiques et rencontres éducatives ouverts à la jeunesse du territoire.",
    category: "INTERIEURS",
  },
  {
    id: "espace-salle-reunion",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 15.28.58.jpeg",
    title: "Salle de révision et de travail en groupe",
    description:
      "Une salle calme équipée d'une grande table et de fauteuils confortables pour préparer les examens, réviser en équipe et avancer sur des projets.",
    category: "INTERIEURS",
  },
  {
    id: "espace-salle-formation",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 13.58.45.jpeg",
    title: "Salle d'atelier et d'accompagnement",
    description:
      "Un espace équipé d'un écran et d'un tableau pour les séances de renforcement scolaire, les ateliers pratiques et l'accompagnement des apprenants.",
    category: "INTERIEURS",
  },
  {
    id: "espace-galerie-couverte",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 13.58.414.jpeg",
    title: "Galerie couverte et allée verdoyante",
    description:
      "Un passage ombragé et calme reliant les salles d'étude et de formation, apprécié pour réviser au calme ou échanger entre deux séances.",
    category: "EXTERIEURS",
  },
  {
    id: "espace-cour-arboree",
    src: "/espace-acceent/WhatsApp Image 2026-12-29 at 13.58.46.jpeg",
    title: "Cour arborée et espace de respiration",
    description:
      "Un cadre verdoyant et paisible offrant aux élèves, étudiants et jeunes un lieu agréable pour étudier en plein air ou faire une pause.",
    category: "EXTERIEURS",
  },
];
