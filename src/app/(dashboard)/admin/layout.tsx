import type { Metadata } from "next";
import { getSession } from "@/lib/session";
import { getDefaultDashboardForRole } from "@/lib/core";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: {
    template: "%s | Admin ACCEENT",
    default: "Tableau de bord | Admin ACCEENT",
  },
  description: "Espace d'administration ACCEENT.",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // ── Protection serveur stricte : seul le rôle ADMIN accède à /admin ───────
  const session = await getSession();

  if (!session) {
    redirect("/auth/login?callbackUrl=/admin");
  }

  if (session.role !== "ADMIN") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  return (
    <AdminShell
      user={{
        name: `${session.firstname} ${session.lastname}`.trim(),
        email: session.email,
        role: session.role,
      }}
    >
      {children}
    </AdminShell>
  );
}
