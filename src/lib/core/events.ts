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
