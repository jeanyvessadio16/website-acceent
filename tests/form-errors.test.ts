import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  applyServerActionErrors,
  clearFieldError,
  countFieldErrors,
  extractZodFieldErrors,
} from "@/lib/core/form-errors";
import { createEventSchema } from "@/validation/event";
import { createPostSchema } from "@/validation/post";
import { submitApplicationSchema } from "@/validation/application";

describe("Per-Field Zod Form Error Extraction", () => {
  it("extrait simultanément toutes les erreurs de champs invalides sur createEventSchema", () => {
    const parsed = createEventSchema.safeParse({
      title: "A",
      description: "Court",
      location: "",
      startDate: "",
      capacity: -5,
      meetingUrl: "javascript:alert(1)",
      isOnline: true,
      published: true,
      isPast: false,
    });

    assert.equal(parsed.success, false);
    const errors = extractZodFieldErrors(parsed.error);

    assert.ok(errors.title);
    assert.ok(errors.description);
    assert.ok(errors.location);
    assert.ok(errors.startDate);
    assert.ok(errors.capacity);
    assert.ok(errors.meetingUrl);
    assert.equal(countFieldErrors(errors), 6);
  });

  it("rattache les erreurs de tableau imbriquées (ex: tags.0) au champ racine tags", () => {
    const parsed = createPostSchema.safeParse({
      title: "OK",
      content: "Trop",
      tags: ["Valide", "Tag<script>"],
      link: "javascript:alert(1)",
    });

    assert.equal(parsed.success, false);
    const errors = extractZodFieldErrors(parsed.error);

    assert.ok(errors.title);
    assert.ok(errors.content);
    assert.ok(errors.tags);
    assert.ok(errors.link);
  });

  it("valide simultanément tous les champs obligatoires d'une candidature", () => {
    const parsed = submitApplicationSchema.safeParse({
      programSlug: "inexistant",
      phone: "123",
      city: "A",
      motivation: "Court",
      documentUrl: "ftp://invalid-file",
    });

    assert.equal(parsed.success, false);
    const errors = extractZodFieldErrors(parsed.error);

    assert.equal(countFieldErrors(errors), 5);
    assert.ok(errors.programSlug);
    assert.ok(errors.phone);
    assert.ok(errors.city);
    assert.ok(errors.motivation);
    assert.ok(errors.documentUrl);
  });

  it("efface uniquement l'erreur du champ modifié et préserve la référence sinon", () => {
    const initial = { title: "Titre requis", email: "Email invalide", _form: "Erreur globale" };
    const unchanged = clearFieldError(initial, "phone");
    assert.equal(unchanged, initial);

    const updated = clearFieldError(initial, "title");
    assert.equal(updated.title, undefined);
    assert.equal(updated.email, "Email invalide");
    assert.equal(countFieldErrors(updated), 1);
  });

  it("mappe correctement les fieldErrors serveur vs erreur globale", () => {
    const withFields = applyServerActionErrors({
      message: "Erreurs détectées",
      fieldErrors: { email: "Adresse déjà utilisée", phone: "Format invalide" },
    });
    assert.deepEqual(withFields.fieldErrors, {
      email: "Adresse déjà utilisée",
      phone: "Format invalide",
    });
    assert.equal(withFields.formError, null);

    const withGlobalOnly = applyServerActionErrors({
      message: "Service temporairement indisponible.",
    });
    assert.deepEqual(withGlobalOnly.fieldErrors, {});
    assert.equal(withGlobalOnly.formError, "Service temporairement indisponible.");
  });
});
