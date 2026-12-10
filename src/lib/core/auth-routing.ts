/**
 * Règles centralisées de routage et de contrôle d'accès par rôle utilisateur.
 */

export function getDefaultDashboardForRole(role: string): string {
  if (role === "ADMIN") return "/admin";
  if (role === "AUTHOR") return "/auteur";
  return "/dashboard";
}

export function canRoleAccessPath(role: string, pathname: string): boolean {
  const cleanPath = pathname.split("?")[0]?.split("#")[0] || "/";

  if (cleanPath === "/admin" || cleanPath.startsWith("/admin/")) {
    return role === "ADMIN";
  }

  if (cleanPath === "/auteur" || cleanPath.startsWith("/auteur/")) {
    return role === "AUTHOR";
  }

  if (cleanPath === "/dashboard" || cleanPath.startsWith("/dashboard/")) {
    return role !== "ADMIN";
  }

  return true;
}

export function resolveSafePostLoginRedirect(
  role: string,
  callbackUrl?: string
): string {
  const defaultTarget = getDefaultDashboardForRole(role);

  if (
    !callbackUrl ||
    !callbackUrl.startsWith("/") ||
    /^\/[\\/]/.test(callbackUrl)
  ) {
    return defaultTarget;
  }

  if (!canRoleAccessPath(role, callbackUrl)) {
    return defaultTarget;
  }

  return callbackUrl;
}
