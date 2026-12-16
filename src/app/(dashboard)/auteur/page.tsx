import { redirect } from "next/navigation";
import { AuthorDashboardClient } from "@/components/admin/AuthorDashboardClient";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import { getAuthorDashboardData } from "@/repositories/dashboard.repository";

export default async function AuteurDashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login?callbackUrl=/auteur");
  }

  if (session.role !== "AUTHOR") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const displayName = `${session.firstname} ${session.lastname}`.trim();
  const authorData = await getAuthorDashboardData(session.userId);

  return <AuthorDashboardClient authorName={displayName} data={authorData} />;
}
