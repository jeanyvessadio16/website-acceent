import type { MetadataRoute } from "next";
import { SITE_URL, siteRoutes } from "@/lib/seo";
import prisma from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = siteRoutes.map(
    ({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path === "/" ? "" : path}`,
      lastModified,
      changeFrequency,
      priority,
    }),
  );

  let postEntries: MetadataRoute.Sitemap = [];
  let eventEntries: MetadataRoute.Sitemap = [];

  try {
    const [dbPosts, dbEvents] = await Promise.all([
      prisma.post.findMany({
        where: { published: true },
        select: { id: true, slug: true, updatedAt: true },
      }),
      prisma.event.findMany({
        where: { published: true },
        select: { id: true, slug: true, updatedAt: true },
      }),
    ]);

    postEntries = dbPosts.map((post) => ({
      url: `${SITE_URL}/actualites/${post.id}`,
      lastModified: post.updatedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    eventEntries = dbEvents.map((ev) => ({
      url: `${SITE_URL}/evenements/${ev.slug || ev.id}`,
      lastModified: ev.updatedAt,
      changeFrequency: "weekly",
      priority: 0.75,
    }));
  } catch (error) {
    console.error("Erreur lors de la génération dynamique du sitemap:", error);
  }

  return [...staticEntries, ...postEntries, ...eventEntries];
}
