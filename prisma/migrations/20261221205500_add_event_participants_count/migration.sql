ALTER TABLE "public"."events"
ADD COLUMN IF NOT EXISTS "participantsCount" INTEGER;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'events_participantsCount_non_negative_chk'
  ) THEN
    ALTER TABLE "public"."events"
    ADD CONSTRAINT "events_participantsCount_non_negative_chk"
    CHECK ("participantsCount" IS NULL OR "participantsCount" >= 0);
  END IF;
END $$;
