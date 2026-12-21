const GMAIL_DOMAINS = new Set(["gmail.com", "googlemail.com"]);

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "guerrillamail.net",
  "guerrillamail.de",
  "sharklasers.com",
  "grr.la",
  "tempmail.com",
  "temp-mail.org",
  "temp-mail.io",
  "10minutemail.com",
  "10minutemail.net",
  "minutemail.com",
  "trashmail.com",
  "trashmail.net",
  "trashmail.me",
  "dispostable.com",
  "maildrop.cc",
  "getnada.com",
  "nada.email",
  "mohmal.com",
  "fakeinbox.com",
  "throwawaymail.com",
  "burnermail.io",
  "mailnesia.com",
  "tempr.email",
  "emailondeck.com",
  "mintemail.com",
  "mytemp.email",
  "getairmail.com",
  "tempinbox.com",
  "mailcatch.com",
  "spamgourmet.com",
  "dropmail.me",
  "crazymailing.com",
  "tmpmail.org",
  "tmpmail.net",
  "inboxbear.com",
  "moakt.com",
  "harakirimail.com",
]);

export function isGmailDomain(domain: string): boolean {
  return GMAIL_DOMAINS.has(domain.trim().toLowerCase());
}

function isDisposableDomain(domain: string): boolean {
  const normalized = domain.trim().toLowerCase();
  if (DISPOSABLE_EMAIL_DOMAINS.has(normalized)) {
    return true;
  }
  for (const blocked of DISPOSABLE_EMAIL_DOMAINS) {
    if (normalized.endsWith(`.${blocked}`)) {
      return true;
    }
  }
  return false;
}

/**
 * Pour Gmail/Googlemail, retourne la partie locale canonique (minuscules, sans alias `+tag`, sans `.`).
 * Retourne `null` pour les autres domaines.
 */
export function getCanonicalGmailLocalPart(email: string): string | null {
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split("@");
  if (parts.length !== 2) return null;
  const [rawLocal, domain] = parts;
  if (!rawLocal || !domain || !isGmailDomain(domain)) return null;
  const withoutPlus = rawLocal.split("+")[0] ?? "";
  const canonical = withoutPlus.replace(/\./g, "");
  return canonical || null;
}

/**
 * Normalise une adresse e-mail pour la détection de doublons :
 * les variantes Gmail/Googlemail (points, `+tag`, googlemail.com) sont ramenées à `<canonique>@gmail.com`.
 */
export function normalizeEmailForDuplicateCheck(email: string): string {
  const normalized = email.trim().toLowerCase();
  const canonicalGmailLocal = getCanonicalGmailLocalPart(normalized);
  if (canonicalGmailLocal) {
    return `${canonicalGmailLocal}@gmail.com`;
  }
  return normalized;
}

/**
 * Détecte et bloque les adresses jetables, les alias `+tag` et les adresses obfusquées
 * par « dot-stuffing » (ex: `l.u.cas.berryz.rx.xkqe.g.j@gmail.com`).
 */
export function validateRegistrationEmail(email: string): {
  valid: boolean;
  reason?: string;
} {
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, reason: "Format d'adresse e-mail invalide." };
  }

  const [localPart, domain] = parts;

  if (isDisposableDomain(domain)) {
    return {
      valid: false,
      reason: "Les adresses e-mail jetables ou temporaires ne sont pas autorisées.",
    };
  }

  if (localPart.includes("+")) {
    return {
      valid: false,
      reason:
        "Les alias d'adresse e-mail contenant « + » ne sont pas autorisés pour l'inscription.",
    };
  }

  const segments = localPart.split(".");
  if (segments.some((seg) => seg.length === 0)) {
    return { valid: false, reason: "Format d'adresse e-mail invalide." };
  }

  const dotCount = segments.length - 1;
  const singleCharSegments = segments.filter((s) => s.length === 1).length;
  const shortSegments = segments.filter((s) => s.length <= 2).length;
  const hasAdjacentSingleChars = segments.some(
    (s, i) => s.length === 1 && segments[i + 1]?.length === 1
  );

  const isObfuscated =
    dotCount >= 4 ||
    singleCharSegments >= 3 ||
    (isGmailDomain(domain) &&
      (hasAdjacentSingleChars ||
        singleCharSegments >= 2 ||
        (dotCount >= 3 && shortSegments >= 1))) ||
    (dotCount >= 3 && dotCount / localPart.length >= 0.2);

  if (isObfuscated) {
    return {
      valid: false,
      reason:
        "Cette adresse e-mail semble suspecte ou obfusquée (trop de points ou format inhabituel). Veuillez utiliser une adresse e-mail personnelle valide.",
    };
  }

  return { valid: true };
}
