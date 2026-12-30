import type { Metadata } from "next";
import { buildSocialSharingMetadata } from "@/lib/social-metadata";

export const SITE_NAME = "ACCEENT";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.acceent.org"
).replace(/\/+$/, "");

export const DEFAULT_DESCRIPTION =
  "ACCEENT (Action pour la Contribution Collective pour l'Éducation, l'Entrepreneuriat et le Numérique des Territoires) est l'association principale basée à Ziguinchor (Santhiaba, Sénégal). Elle agit pour l'éducation, l'entrepreneuriat et l'inclusion numérique des jeunes et des femmes en Casamance.";

export const DEFAULT_KEYWORDS = [
  // Nom et identité principale de l'Association (SEO & GEO)
  "ACCEENT",
  "Association ACCEENT",
  "Association ACCEENT Ziguinchor",
  "ACCEENT Ziguinchor",
  "ACCEENT Santhiaba",
  "ACCEENT Sénégal",
  "ACCEENT Casamance",
  "ACCEENT ONG",
  "ACCEENT organisation",
  "ONG ACCEENT",
  "A.C.C.E.E.N.T.",
  "Action pour la Contribution Collective pour l'Éducation l'Entrepreneuriat et le Numérique des Territoires",
  "association Ziguinchor",
  "association Santhiaba",
  "ONG Ziguinchor",
  "ONG Casamance",
  "ONG Sénégal",
  // Domaines d'action
  "éducation Ziguinchor",
  "entrepreneuriat Sénégal",
  "numérique Casamance",
  "inclusion numérique Ziguinchor",
  "formation jeunes Ziguinchor",
  // Programmes
  "ACCEENT Elles",
  "ACCEENT4ELLES",
  "ACCEENT Incub",
  "ACCEENT Incubateur Ziguinchor",
  "Tut-Tank Ziguinchor",
  "Forum Entrepreneur Ziguinchor",
  "Atelier Entrepreneuriat Casamance",
  "WRO Sénégal World Robot Olympiad",
  "AI4Good intelligence artificielle Ziguinchor",
  // Cibles et impact
  "femmes tech Sénégal",
  "autonomisation femmes Ziguinchor",
  "mentorat jeunes filles Ziguinchor",
  "jeunes Casamance",
  // Territoire
  "développement territorial Sénégal",
  "innovation sociale Ziguinchor",
  "Casamance développement",
];

export const OG_IMAGE_PATH = "/og-acceent.png";

export const OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "ACCEENT — Éducation, Entrepreneuriat et Numérique à Ziguinchor, Sénégal",
} as const;

/** Balises GEO géographiques et métadonnées d'entité IA (Ziguinchor, Sénégal, ACCEENT) */
export const GEO_METADATA = {
  "geo.region": "SN-ZG",
  "geo.placename": "Ziguinchor, Santhiaba, Sénégal",
  "geo.position": "12.5683;-16.2733",
  ICBM: "12.5683, -16.2733",
  "application-name": "ACCEENT",
  author: "Association ACCEENT",
  publisher: "ACCEENT",
  subject: "Association ACCEENT — Éducation, Entrepreneuriat et Numérique à Ziguinchor, Sénégal",
};

/** Routes statiques du site — utilisées par le sitemap et la navigation */
export const siteRoutes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/actualites", priority: 0.85, changeFrequency: "daily" as const },
  { path: "/evenements", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/espace", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/education", priority: 0.9, changeFrequency: "weekly" as const },
  {
    path: "/entreprenariat",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  { path: "/numerique", priority: 0.9, changeFrequency: "weekly" as const },
  {
    path: "/acceent-elles",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/tut-tank", priority: 0.85, changeFrequency: "monthly" as const },
  {
    path: "/acceent-incub",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/atelier-entreprenariat",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/forum-entrepreneur",
    priority: 0.85,
    changeFrequency: "monthly" as const,
  },
  { path: "/wro", priority: 0.85, changeFrequency: "monthly" as const },
  // Correction : la route réelle est /ai4good (pas /ia4good)
  { path: "/ai4good", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/cgu", priority: 0.3, changeFrequency: "yearly" as const },
  {
    path: "/politique-de-confidentialite",
    priority: 0.3,
    changeFrequency: "yearly" as const,
  },
];

type CreatePageMetadataOptions = {
  title: string;
  description?: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  skipCanonical?: boolean;
  /** Date de dernière modification (ISO 8601). Améliore la fraîcheur pour Google. */
  dateModified?: string;
  image?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
    type?: string;
  };
  type?: "website" | "article";
};

export function createPageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  keywords,
  noIndex = false,
  skipCanonical = false,
  dateModified,
  image,
  type,
}: CreatePageMetadataOptions): Metadata {
  const social = buildSocialSharingMetadata({
    title,
    description,
    path,
    image,
    type,
  });
  const canonicalUrl = path.startsWith("/") ? path : `/${path}`;

  return {
    title,
    description,
    keywords: keywords ?? DEFAULT_KEYWORDS,
    ...(skipCanonical
      ? {}
      : {
          alternates: {
            canonical: canonicalUrl,
            // hreflang pour les moteurs localisés (fr-SN = Sénégal)
            languages: {
              "fr-SN": `${SITE_URL}${canonicalUrl}`,
              "fr-FR": `${SITE_URL}${canonicalUrl}`,
              "fr": `${SITE_URL}${canonicalUrl}`,
              "x-default": `${SITE_URL}${canonicalUrl}`,
            },
          },
        }),
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: social.openGraph,
    twitter: social.twitter,
    other: {
      ...GEO_METADATA,
      ...(social.other ?? {}),
      // GEO enrichi — aide les IA/LLMs à situer le contenu géographiquement
      "place:location:latitude": "12.5683",
      "place:location:longitude": "-16.2733",
      // Date de modification pour la fraîcheur du contenu
      ...(dateModified ? { "article:modified_time": dateModified } : {}),
    },
  };
}

const rootSocial = buildSocialSharingMetadata({
  title: `${SITE_NAME} — Éducation, entrepreneuriat et numérique à Ziguinchor`,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Éducation, entrepreneuriat et numérique à Ziguinchor`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "nonprofit",
  classification: "Education, Entrepreneurship, Digital Inclusion",
  icons: {
    icon: [
      { url: "/logo/favicon.ico" },
      { url: "/logo/logo-acceent.png", type: "image/png" },
    ],
    shortcut: "/logo/favicon.ico",
    apple: "/logo/logoACCEENT.png",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  openGraph: rootSocial.openGraph,
  twitter: rootSocial.twitter,
  other: {
    ...GEO_METADATA,
    ...(rootSocial.other ?? {}),
    "place:location:latitude": "12.5683",
    "place:location:longitude": "-16.2733",
  },
};
