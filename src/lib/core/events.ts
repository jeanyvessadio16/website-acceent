/**
 * Fenêtre de tolérance (12 h) permettant d'afficher les événements du jour
 * dans la liste « À venir » tant qu'ils ne sont pas explicitement marqués passés.
 */
export const SAME_DAY_EVENT_GRACE_MS = 12 * 60 * 60 * 1000;

/**
 * Détermine si un événement doit être classé dans « Événements passés »
 * (marqué manuellement passé ou date de début expirée au-delà de 12 h).
 */
export function isEventPast(
  event: { isPast?: boolean | null; startDate: Date | string },
  nowMs = Date.now()
): boolean {
  if (event.isPast === true) {
    return true;
  }

  const startMs =
    event.startDate instanceof Date
      ? event.startDate.getTime()
      : Date.parse(event.startDate);

  if (Number.isNaN(startMs)) {
    return false;
  }

  return startMs < nowMs - SAME_DAY_EVENT_GRACE_MS;
}

export type EventTimeFilter = "all" | "upcoming" | "past";

function parseEventTimestampMs(iso: string): number {
  const ms = Date.parse(iso);
  return Number.isNaN(ms) ? 0 : ms;
}

/**
 * Filtre et trie les événements selon le filtre temporel sélectionné :
 * - « upcoming » : événements à venir triés par date croissante
 * - « past » : événements passés triés du plus récent au plus ancien
 * - « all » : événements à venir en premier (croissant), puis événements passés (décroissant)
 */
export function filterAndSortEvents<
  T extends { isPast?: boolean | null; startDateIso: string },
>(events: readonly T[], filter: EventTimeFilter, nowMs = Date.now()): T[] {
  const upcoming: T[] = [];
  const past: T[] = [];

  for (const ev of events) {
    if (isEventPast({ isPast: ev.isPast, startDate: ev.startDateIso }, nowMs)) {
      past.push(ev);
    } else {
      upcoming.push(ev);
    }
  }

  upcoming.sort(
    (a, b) =>
      parseEventTimestampMs(a.startDateIso) - parseEventTimestampMs(b.startDateIso)
  );
  past.sort(
    (a, b) =>
      parseEventTimestampMs(b.startDateIso) - parseEventTimestampMs(a.startDateIso)
  );

  if (filter === "upcoming") {
    return upcoming;
  }
  if (filter === "past") {
    return past;
  }
  return [...upcoming, ...past];
}

/**
 * Construit le chemin public canonique de la page détail d'un événement.
 */
export function getEventDetailPath(event: { id: string; slug?: string | null }): string {
  const segment = event.slug?.trim() || event.id;
  return `/evenements/${segment}`;
}

/**
 * N'expose l'URL de visioconférence qu'aux participants inscrits.
 */
export function getVisibleMeetingUrl(
  event: { isOnline: boolean; meetingUrl?: string | null },
  isRegistered: boolean
): string | null {
  if (!isRegistered || !event.isOnline) {
    return null;
  }
  const clean = event.meetingUrl?.trim();
  return clean || null;
}

/**
 * Retourne le nombre de participants effectif d'un événement :
 * privilégie le total saisi manuellement (`participantsCount`) lorsqu'il est renseigné,
 * sinon retombe sur le nombre d'inscriptions enregistrées.
 */
export function getEffectiveParticipantsCount(event: {
  participantsCount?: number | null;
  registrationCount: number;
}): number {
  if (
    typeof event.participantsCount === "number" &&
    Number.isFinite(event.participantsCount) &&
    event.participantsCount >= 0
  ) {
    return event.participantsCount;
  }
  return event.registrationCount;
}
