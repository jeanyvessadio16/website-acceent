import { z } from "zod";
import { ACCEENT_PROGRAMS } from "@/lib/constants/platform";

const PROGRAM_SLUGS = ACCEENT_PROGRAMS.map((p) => p.slug) as [string, ...string[]];

export const toggleProgramActiveSchema = z.object({
  slug: z.enum(PROGRAM_SLUGS, {
    error: () => "Programme ACCEENT invalide.",
  }),
  active: z.boolean({
    error: () => "Statut d'activation invalide.",
  }),
});

export type ToggleProgramActiveInput = z.input<typeof toggleProgramActiveSchema>;
