ALTER TABLE "public"."events"
ADD COLUMN IF NOT EXISTS "isPast" BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS "events_published_isPast_startDate_idx"
  ON "public"."events"("published", "isPast", "startDate");
