import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  filterAndSortEvents,
  getEffectiveParticipantsCount,
  getEventDetailPath,
  getVisibleMeetingUrl,
  isEventPast,
  SAME_DAY_EVENT_GRACE_MS,
} from "@/lib/core/events";
import { createEventSchema, updateEventSchema } from "@/validation/event";

describe("Event Past/Upcoming Status", () => {
  it("classe immédiatement comme passé un événement marqué isPast=true même avec une date future", () => {
    const nowMs = Date.parse("2026-12-09T12:00:00.000Z");
    assert.equal(
      isEventPast({ isPast: true, startDate: "2026-12-20T10:00:00.000Z" }, nowMs),
      true
    );
    assert.equal(
      isEventPast({ isPast: true, startDate: new Date("2026-12-09T15:00:00.000Z") }, nowMs),
      true
    );
  });

  it("garde à venir un événement récent (< 12 h) non marqué passé et bascule au-delà de 12 h", () => {
    const nowMs = Date.parse("2026-12-09T18:00:00.000Z");
    const futureDate = new Date(nowMs + 60 * 60 * 1000);
    const sameDayRecent = new Date(nowMs - (SAME_DAY_EVENT_GRACE_MS - 60_000));
    const expiredDate = new Date(nowMs - (SAME_DAY_EVENT_GRACE_MS + 60_000));

    assert.equal(isEventPast({ isPast: false, startDate: futureDate }, nowMs), false);
    assert.equal(isEventPast({ isPast: false, startDate: sameDayRecent }, nowMs), false);
    assert.equal(isEventPast({ isPast: false, startDate: expiredDate }, nowMs), true);
  });

  it("valide isPast dans createEventSchema et updateEventSchema", () => {
    const defaultParsed = createEventSchema.parse({
      title: "Atelier Entrepreneuriat",
      description: "Session pratique à Ziguinchor pour les jeunes porteurs de projets.",
      location: "Ziguinchor",
      startDate: "2026-12-15T10:00",
    });
    assert.equal(defaultParsed.isPast, false);

    const pastParsed = createEventSchema.parse({
      title: "Forum Passé 2025",
      description: "Édition archivée du forum de l'entrepreneur en Casamance.",
      location: "Ziguinchor",
      startDate: "2025-11-10T09:00",
      isPast: true,
    });
    assert.equal(pastParsed.isPast, true);

    const partialUpdate = updateEventSchema.parse({ isPast: true });
    assert.equal(partialUpdate.isPast, true);
  });

  it("génère le chemin canonique /evenements/[slug|id] et protège meetingUrl aux seuls inscrits", () => {
    assert.equal(
      getEventDetailPath({ id: "ev-123", slug: "forum-entrepreneur-2026" }),
      "/evenements/forum-entrepreneur-2026"
    );
    assert.equal(
      getEventDetailPath({ id: "ev-123", slug: "  " }),
      "/evenements/ev-123"
    );

    assert.equal(
      getVisibleMeetingUrl(
        { isOnline: true, meetingUrl: "https://meet.google.com/abc-defg-hij" },
        false
      ),
      null
    );
    assert.equal(
      getVisibleMeetingUrl(
        { isOnline: true, meetingUrl: "https://meet.google.com/abc-defg-hij" },
        true
      ),
      "https://meet.google.com/abc-defg-hij"
    );
    assert.equal(
      getVisibleMeetingUrl(
        { isOnline: false, meetingUrl: "https://meet.google.com/abc-defg-hij" },
        true
      ),
      null
    );
  });

  it("filtre et trie correctement tous, à venir (croissant) et passés (décroissant)", () => {
    const nowMs = Date.parse("2026-12-09T12:00:00.000Z");
    const sample = [
      { id: "up-late", isPast: false, startDateIso: "2026-12-22T10:00:00.000Z" },
      { id: "past-old", isPast: false, startDateIso: "2026-11-01T10:00:00.000Z" },
      { id: "past-forced-future", isPast: true, startDateIso: "2026-12-30T10:00:00.000Z" },
      { id: "up-soon", isPast: false, startDateIso: "2026-12-10T10:00:00.000Z" },
      { id: "past-recent", isPast: false, startDateIso: "2026-12-05T10:00:00.000Z" },
    ];

    assert.deepEqual(
      filterAndSortEvents(sample, "upcoming", nowMs).map((e) => e.id),
      ["up-soon", "up-late"]
    );
    assert.deepEqual(
      filterAndSortEvents(sample, "past", nowMs).map((e) => e.id),
      ["past-forced-future", "past-recent", "past-old"]
    );
    assert.deepEqual(
      filterAndSortEvents(sample, "all", nowMs).map((e) => e.id),
      ["up-soon", "up-late", "past-forced-future", "past-recent", "past-old"]
    );
  });

  it("valide participantsCount (entier >= 0 ou null) et calcule le nombre effectif de participants", () => {
    const baseEvent = {
      title: "Forum Passé 2025",
      description: "Édition archivée du forum de l'entrepreneur en Casamance.",
      location: "Ziguinchor",
      startDate: "2025-11-10T09:00",
      isPast: true,
    };

    assert.equal(
      createEventSchema.parse({ ...baseEvent, participantsCount: 120 })
        .participantsCount,
      120
    );
    assert.equal(
      createEventSchema.parse({ ...baseEvent, participantsCount: 0 })
        .participantsCount,
      0
    );
    assert.equal(
      createEventSchema.parse({ ...baseEvent, participantsCount: null })
        .participantsCount,
      null
    );
    assert.equal(updateEventSchema.parse({ participantsCount: 85 }).participantsCount, 85);

    assert.equal(
      createEventSchema.safeParse({ ...baseEvent, participantsCount: -5 }).success,
      false
    );
    assert.equal(
      createEventSchema.safeParse({ ...baseEvent, participantsCount: 12.5 }).success,
      false
    );

    assert.equal(
      getEffectiveParticipantsCount({ participantsCount: 120, registrationCount: 8 }),
      120
    );
    assert.equal(
      getEffectiveParticipantsCount({ participantsCount: 0, registrationCount: 8 }),
      0
    );
    assert.equal(
      getEffectiveParticipantsCount({ participantsCount: null, registrationCount: 8 }),
      8
    );
    assert.equal(
      getEffectiveParticipantsCount({ participantsCount: undefined, registrationCount: 3 }),
      3
    );
  });

  it("filtre meetingUrl via getVisibleMeetingUrl sur /dashboard/evenements", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "src/app/dashboard/evenements/page.tsx"),
      "utf8"
    );
    assert.match(source, /getVisibleMeetingUrl\(/);
    assert.equal(/meetingUrl:\s*ev\.meetingUrl\b/.test(source), false);
  });
});
