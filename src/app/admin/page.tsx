import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import { getAdminDashboardData } from "@/repositories/dashboard.repository";

export default async function AdminDashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login?callbackUrl=/admin");
  }

  if (session.role !== "ADMIN") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const displayName = `${session.firstname} ${session.lastname}`.trim();
  const adminData = await getAdminDashboardData();

  return <AdminDashboardClient adminName={displayName} data={adminData} />;
}
