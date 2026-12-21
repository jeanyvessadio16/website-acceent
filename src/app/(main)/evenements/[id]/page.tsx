import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { createPageMetadata } from "@/lib/seo";
import { isSafeUrl, type ProgramPoleKey } from "@/lib/constants/platform";
import {
  getEventDetailPath,
  getVisibleMeetingUrl,
  isEventPast,
} from "@/lib/core/events";
import { BreadcrumbJsonLd, EventJsonLd } from "@/components/seo/JsonLd";
import { EventDetailView } from "@/components/events/EventDetailView";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

async function findPublishedEvent(idOrSlug: string) {
  return prisma.event.findFirst({
    where: {
      published: true,
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
    },
    include: {
      _count: { select: { registrations: true } },
      createdBy: { select: { firstname: true, lastname: true } },
    },
  });
}

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { id } = await params;

  try {
    const event = await findPublishedEvent(id);

    if (!event) {
      return createPageMetadata({
        title: "Événement introuvable",
        description: "L'événement demandé n'existe pas ou n'est plus disponible.",
        path: `/evenements/${id}`,
        noIndex: true,
      });
    }

    const detailPath = getEventDetailPath({ id: event.id, slug: event.slug });
    const safeImage =
      event.imageUrl && isSafeUrl(event.imageUrl) ? event.imageUrl : undefined;

    return createPageMetadata({
      title: event.title,
      description: event.description.slice(0, 160),
      path: detailPath,
      dateModified: event.updatedAt.toISOString(),
      image: safeImage ? { url: safeImage, alt: event.title } : undefined,
    });
  } catch {
    return createPageMetadata({
      title: "Événements ACCEENT",
      description: "Découvrez les événements et ateliers organisés par ACCEENT.",
      path: `/evenements/${id}`,
    });
  }
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const session = await getSession();

  let event = null;
  let myRegistration: { id: string; ticketCode: string } | null = null;

  try {
    event = await findPublishedEvent(id);
    if (event && session) {
      myRegistration = await prisma.eventRegistration.findUnique({
        where: {
          eventId_userId: {
            eventId: event.id,
            userId: session.userId,
          },
        },
        select: { id: true, ticketCode: true },
      });
    }
  } catch (error) {
    console.error("Erreur lors du chargement du détail de l'événement:", error);
  }

  if (!event) {
    notFound();
  }

  const initialIsPast = isEventPast({
    isPast: event.isPast,
    startDate: event.startDate,
  });

  const detailPath = getEventDetailPath({ id: event.id, slug: event.slug });
  const organizerName = event.createdBy
    ? `${event.createdBy.firstname} ${event.createdBy.lastname}`.trim()
    : "ACCEENT";

  return (
    <>
      <EventJsonLd
        name={event.title}
        description={event.description.slice(0, 300)}
        url={detailPath}
        imageUrl={event.imageUrl}
        startDate={event.startDate.toISOString()}
        endDate={event.endDate ? event.endDate.toISOString() : null}
        location={event.location}
        isOnline={event.isOnline}
        isPast={initialIsPast}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", item: "/" },
          { name: "Événements", item: "/evenements" },
          { name: event.title, item: detailPath },
        ]}
      />
      <div className="min-h-screen bg-slate-50/50 py-12 sm:py-16">
        <EventDetailView
          event={{
            id: event.id,
            title: event.title,
            slug: event.slug,
            description: event.description,
            pole: (event.pole as ProgramPoleKey) || null,
            location: event.location,
            isOnline: event.isOnline,
            meetingUrl: getVisibleMeetingUrl(event, Boolean(myRegistration)),
            imageUrl: event.imageUrl,
            startDateIso: event.startDate.toISOString(),
            startDateFormatted: event.startDate.toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
            endDateFormatted: event.endDate
              ? event.endDate.toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : null,
            capacity: event.capacity,
            isPast: event.isPast,
            participantsCount: event.participantsCount,
            registrationCount: event._count.registrations,
            myTicketCode: myRegistration?.ticketCode || null,
            myRegistrationId: myRegistration?.id || null,
            organizerName: organizerName || "ACCEENT",
          }}
          isAuthenticated={Boolean(session)}
          initialIsPast={initialIsPast}
        />
      </div>
    </>
  );
}
