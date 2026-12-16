import type { Metadata } from "next";
import { UserList } from "@/components/admin/UserList";
import prisma from "@/lib/prisma";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Utilisateurs",
};

export default async function UtilisateursPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string; action?: string }>;
}) {
  const [session, sp] = await Promise.all([getSession(), searchParams]);

  if (!session) {
    redirect("/auth/login?callbackUrl=/admin/utilisateurs");
  }
  if (session.role !== "ADMIN") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const initialOpenCreate = sp.new === "true" || sp.action === "new";

  const dbUsers = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      firstname: true,
      lastname: true,
      email: true,
      role: true,
      age: true,
      sexe: true,
      milieuResidence: true,
      telephone: true,
      sdh: true,
      createdAt: true,
    },
  });

  const formattedUsers = dbUsers.map((u) => ({
    id: u.id,
    firstname: u.firstname,
    lastname: u.lastname,
    email: u.email,
    role: u.role,
    age: u.age,
    sexe: u.sexe,
    milieuResidence: u.milieuResidence,
    telephone: u.telephone,
    sdh: u.sdh,
    createdAt: u.createdAt.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
  }));

  return (
    <UserList
      users={formattedUsers}
      currentUserEmail={session?.email}
      initialOpenCreate={initialOpenCreate}
    />
  );
}
