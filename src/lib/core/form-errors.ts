import type { ZodError } from "zod";

export type FieldErrors = Record<string, string>;

/**
 * Extrait simultanément la première erreur Zod pour chaque champ invalide.
 * Les chemins imbriqués (ex: `tags.0`) sont rattachés à leur champ racine (`tags`),
 * et les erreurs globales sans chemin utilisent la clé `"_form"`.
 */
export function extractZodFieldErrors(error: ZodError): FieldErrors {
  const fieldErrors: FieldErrors = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }

  return fieldErrors;
}

/**
 * Supprime l'erreur d'un champ lorsqu'il est modifié par l'utilisateur,
 * en conservant la même référence d'objet s'il n'était pas en erreur.
 */
export function clearFieldError(prev: FieldErrors, field: string): FieldErrors {
  if (!(field in prev)) {
    return prev;
  }
  const next = { ...prev };
  delete next[field];
  return next;
}

/**
 * Retourne le nombre de champs en erreur (hors erreurs globales `_form`).
 */
export function countFieldErrors(errors: FieldErrors): number {
  return Object.keys(errors).filter((k) => k !== "_form").length;
}

/**
 * Normalise la réponse d'échec d'une Server Action vers les erreurs par champ
 * et l'éventuelle erreur globale de bannière.
 */
export function applyServerActionErrors(res: {
  message: string;
  fieldErrors?: Record<string, string>;
}): { fieldErrors: FieldErrors; formError: string | null } {
  const incoming = res.fieldErrors;
  if (incoming && Object.keys(incoming).length > 0) {
    return {
      fieldErrors: { ...incoming },
      formError: incoming._form ?? null,
    };
  }
  return {
    fieldErrors: {},
    formError: res.message,
  };
}
