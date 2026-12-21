import { createPageMetadata } from "@/lib/seo";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { PublicEventsList, type PublicEventItem } from "@/components/events/PublicEventsList";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { CalendarDays } from "lucide-react";
import type { ProgramPoleKey } from "@/lib/constants/platform";
import { getVisibleMeetingUrl } from "@/lib/core/events";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = createPageMetadata({
  title: "Événements, Ateliers & Forums — ACCEENT Ziguinchor",
  description:
    "Calendrier des prochains ateliers, conférences, hackathons et forums organisés par l'association ACCEENT à Ziguinchor et en ligne.",
  path: "/evenements",
  keywords: [
    "événements ACCEENT Ziguinchor",
    "ateliers entrepreneuriat Ziguinchor",
    "forum entrepreneur Casamance",
    "robotique WRO Sénégal",
  ],
});

export default async function EvenementsPublicPage() {
  const session = await getSession();
  let items: PublicEventItem[] = [];

  try {
    const dbEvents = await prisma.event.findMany({
      where: { published: true },
      orderBy: { startDate: "asc" },
      include: {
        _count: { select: { registrations: true } },
        ...(session
          ? {
              registrations: {
                where: { userId: session.userId },
                select: { id: true, ticketCode: true },
              },
            }
          : {}),
      },
    });

    items = dbEvents.map((ev) => {
      const myReg =
        "registrations" in ev && Array.isArray(ev.registrations) && ev.registrations[0]
          ? (ev.registrations[0] as { id: string; ticketCode: string })
          : null;

      return {
        id: ev.id,
        title: ev.title,
        slug: ev.slug,
        description: ev.description,
        pole: (ev.pole as ProgramPoleKey) || null,
        location: ev.location,
        isOnline: ev.isOnline,
        meetingUrl: getVisibleMeetingUrl(ev, Boolean(myReg)),
        imageUrl: ev.imageUrl,
        startDateIso: ev.startDate.toISOString(),
        startDateFormatted: ev.startDate.toLocaleDateString("fr-FR", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        endDateFormatted: ev.endDate
          ? ev.endDate.toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })
          : null,
        capacity: ev.capacity,
        isPast: ev.isPast,
        participantsCount: ev.participantsCount,
        registrationCount: ev._count.registrations,
        myTicketCode: myReg ? myReg.ticketCode : null,
        myRegistrationId: myReg ? myReg.id : null,
      };
    });
  } catch (error) {
    console.error("Erreur de chargement des événements:", error);
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Événements", item: "/evenements" },
        ]}
      />
      <div className="min-h-screen bg-slate-50/50 pt-3 pb-10 sm:pt-4 sm:pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-3 sm:space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
            <div className="flex items-center gap-2.5">
              <span className="size-8 rounded-xl bg-[#836182]/10 border border-[#836182]/20 text-[#836182] flex items-center justify-center shrink-0">
                <CalendarDays className="size-4" aria-hidden />
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Événements &amp; Ateliers <span className="text-[#836182]">ACCEENT</span>
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">
              Ateliers, forums et rencontres à Ziguinchor et en ligne
            </p>
          </div>

          <PublicEventsList events={items} isAuthenticated={Boolean(session)} />
        </div>
      </div>
    </>
  );
}
