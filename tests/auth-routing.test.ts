import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  canRoleAccessPath,
  getDefaultDashboardForRole,
  resolveSafePostLoginRedirect,
} from "@/lib/core/auth-routing";

describe("Role-Based Access Routing (/admin vs /auteur vs /dashboard)", () => {
  it("dirige chaque rôle vers son espace par défaut dédié", () => {
    assert.equal(getDefaultDashboardForRole("ADMIN"), "/admin");
    assert.equal(getDefaultDashboardForRole("AUTHOR"), "/auteur");
    assert.equal(getDefaultDashboardForRole("USER"), "/dashboard");
  });

  it("verrouille strictement /admin/** au seul rôle ADMIN", () => {
    assert.equal(canRoleAccessPath("ADMIN", "/admin"), true);
    assert.equal(canRoleAccessPath("ADMIN", "/admin/utilisateurs"), true);
    assert.equal(canRoleAccessPath("AUTHOR", "/admin"), false);
    assert.equal(canRoleAccessPath("AUTHOR", "/admin/articles"), false);
    assert.equal(canRoleAccessPath("USER", "/admin"), false);
    assert.equal(canRoleAccessPath("USER", "/admin/utilisateurs"), false);
  });

  it("verrouille /auteur/** au rôle AUTHOR et bloque ADMIN sur /dashboard/**", () => {
    assert.equal(canRoleAccessPath("AUTHOR", "/auteur"), true);
    assert.equal(canRoleAccessPath("AUTHOR", "/auteur/articles?new=true"), true);
    assert.equal(canRoleAccessPath("USER", "/auteur"), false);
    assert.equal(canRoleAccessPath("ADMIN", "/auteur"), false);

    assert.equal(canRoleAccessPath("USER", "/dashboard"), true);
    assert.equal(canRoleAccessPath("AUTHOR", "/dashboard"), true);
    assert.equal(canRoleAccessPath("ADMIN", "/dashboard"), false);
  });

  it("rejette les callbackUrl interdits au rôle ou les open redirects après connexion", () => {
    assert.equal(
      resolveSafePostLoginRedirect("USER", "/admin/utilisateurs"),
      "/dashboard"
    );
    assert.equal(
      resolveSafePostLoginRedirect("AUTHOR", "/admin/articles"),
      "/auteur"
    );
    assert.equal(
      resolveSafePostLoginRedirect("ADMIN", "/dashboard"),
      "/admin"
    );
    assert.equal(
      resolveSafePostLoginRedirect("ADMIN", "/admin/audit"),
      "/admin/audit"
    );
    assert.equal(
      resolveSafePostLoginRedirect("USER", "//evil.example"),
      "/dashboard"
    );
    assert.equal(
      resolveSafePostLoginRedirect("ADMIN", "/\\evil.example"),
      "/admin"
    );
  });
});
