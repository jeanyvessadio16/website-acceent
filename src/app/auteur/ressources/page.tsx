import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ResourceAdminList } from "@/components/admin/ResourceAdminList";
import prisma from "@/lib/prisma";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import type { ProgramPoleKey, ResourceTypeKey } from "@/lib/constants/platform";

export const metadata: Metadata = {
  title: "Mes ressources",
};

export default async function AuteurRessourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string; action?: string }>;
}) {
  const [session, sp] = await Promise.all([getSession(), searchParams]);
  if (!session) {
    redirect("/auth/login?callbackUrl=/auteur/ressources");
  }
  if (session.role !== "AUTHOR") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const initialOpenCreate = sp.new === "true" || sp.action === "new";

  const dbResources = await prisma.resource.findMany({
    where: { createdById: session.userId },
    orderBy: { createdAt: "desc" },
    include: {
      createdBy: { select: { firstname: true, lastname: true } },
    },
  });

  const formatted = dbResources.map((r) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    pole: r.pole as ProgramPoleKey,
    programTag: r.programTag,
    type: r.type as ResourceTypeKey,
    fileUrl: r.fileUrl,
    fileSize: r.fileSize,
    published: r.published,
    downloadCount: r.downloadCount,
    createdById: r.createdById,
    authorName: `${r.createdBy.firstname} ${r.createdBy.lastname}`,
    createdAt: r.createdAt.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));

  return (
    <ResourceAdminList
      resources={formatted}
      currentUserId={session.userId}
      currentUserRole={session.role}
      initialOpenCreate={initialOpenCreate}
    />
  );
}
