import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuditLogList } from "@/components/admin/AuditLogList";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import { findRecentAuditLogs } from "@/repositories/audit.repository";

export const metadata: Metadata = {
  title: "Journal d'audit",
};

export default async function AdminAuditPage() {
  const session = await getSession();
  if (!session) {
    redirect("/auth/login?callbackUrl=/admin/audit");
  }
  if (session.role !== "ADMIN") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const logs = await findRecentAuditLogs(150);

  return <AuditLogList logs={logs} />;
}
