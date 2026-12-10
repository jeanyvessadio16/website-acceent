import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: {
    template: "%s | Espace Rédacteur ACCEENT",
    default: "Espace Rédacteur | ACCEENT",
  },
  description: "Espace éditorial des rédacteurs ACCEENT.",
  robots: { index: false, follow: false },
};

export default async function AuteurLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login?callbackUrl=/auteur");
  }

  if (session.role !== "AUTHOR") {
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
