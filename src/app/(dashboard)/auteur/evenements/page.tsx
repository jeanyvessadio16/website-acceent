import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EventAdminList } from "@/components/admin/EventAdminList";
import prisma from "@/lib/prisma";
import { getDefaultDashboardForRole } from "@/lib/core";
import { getSession } from "@/lib/session";
import type { ProgramPoleKey } from "@/lib/constants/platform";

export const metadata: Metadata = {
  title: "Mes événements",
};

function toDateTimeLocal(d: Date | null): string {
  if (!d) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export default async function AuteurEvenementsPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string; action?: string }>;
}) {
  const [session, sp] = await Promise.all([getSession(), searchParams]);
  if (!session) {
    redirect("/auth/login?callbackUrl=/auteur/evenements");
  }
  if (session.role !== "AUTHOR") {
    redirect(getDefaultDashboardForRole(session.role));
  }

  const initialOpenCreate = sp.new === "true" || sp.action === "new";

  const dbEvents = await prisma.event.findMany({
    where: { createdById: session.userId },
    orderBy: { startDate: "desc" },
    include: {
      registrations: {
        orderBy: { createdAt: "asc" },
        include: {
          user: { select: { firstname: true, lastname: true, email: true } },
        },
      },
    },
  });

  const formatted = dbEvents.map((ev) => ({
    id: ev.id,
    title: ev.title,
    slug: ev.slug,
    description: ev.description,
    pole: (ev.pole as ProgramPoleKey) || null,
    location: ev.location,
    isOnline: ev.isOnline,
    meetingUrl: ev.meetingUrl,
    imageUrl: ev.imageUrl,
    startDateInput: toDateTimeLocal(ev.startDate),
    endDateInput: toDateTimeLocal(ev.endDate),
    startDateIso: ev.startDate.toISOString(),
    startDateFormatted: ev.startDate.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    capacity: ev.capacity,
    published: ev.published,
    isPast: ev.isPast,
    participantsCount: ev.participantsCount,
    createdById: ev.createdById,
    registrations: ev.registrations.map((r) => ({
      id: r.id,
      ticketCode: r.ticketCode,
      name: `${r.user.firstname} ${r.user.lastname}`,
      email: r.user.email,
      phone: r.phone,
      attended: r.attended,
      createdAt: r.createdAt.toLocaleDateString("fr-FR"),
    })),
  }));

  return (
    <EventAdminList
      events={formatted}
      currentUserId={session.userId}
      currentUserRole={session.role}
      initialOpenCreate={initialOpenCreate}
    />
  );
}
