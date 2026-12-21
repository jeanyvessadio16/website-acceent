import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  getCanonicalGmailLocalPart,
  normalizeEmailForDuplicateCheck,
  validateRegistrationEmail,
} from "@/lib/core/email-guard";
import { loginSchema, registerSchema } from "@/validation/auth";

const validBaseRegistration = {
  firstname: "Awa",
  lastname: "Diatta",
  age: 24,
  sexe: "FEMME" as const,
  milieuResidence: "URBAIN" as const,
  telephone: "+221 77 123 45 67",
  sdh: false,
  acceptCgu: true,
  password: "Password1@",
};

describe("Registration Email Guard (anti dot-stuffing, alias & jetables)", () => {
  it("bloque immédiatement l.u.cas.berryz.rx.xkqe.g.j@gmail.com dans validateRegistrationEmail et registerSchema", () => {
    const spamEmail = "l.u.cas.berryz.rx.xkqe.g.j@gmail.com";
    const check = validateRegistrationEmail(spamEmail);
    assert.equal(check.valid, false);
    assert.ok(check.reason);

    const parsed = registerSchema.safeParse({
      ...validBaseRegistration,
      email: spamEmail,
    });
    assert.equal(parsed.success, false);
    if (!parsed.success) {
      assert.ok(
        parsed.error.issues.some((issue) => issue.path[0] === "email"),
        "Une erreur doit être remontée sur le champ email."
      );
    }
  });

  it("rejette les variantes dot-trick, alias +tag et domaines jetables", () => {
    const blockedEmails = [
      "j.o.h.n.d.o.e@gmail.com",
      "l.u.cas@gmail.com",
      "a.b.c.nom@yahoo.com",
      "awa+spam@gmail.com",
      "test@yopmail.com",
      "bot@mailinator.com",
      "user@sub.tempmail.com",
    ];

    for (const email of blockedEmails) {
      const check = validateRegistrationEmail(email);
      assert.equal(check.valid, false, `L'e-mail devrait être bloqué: ${email}`);
      assert.equal(
        registerSchema.safeParse({ ...validBaseRegistration, email }).success,
        false,
        `registerSchema devrait rejeter: ${email}`
      );
    }
  });

  it("accepte les adresses e-mail légitimes classiques et professionnelles", () => {
    const legitimateEmails = [
      "awa@acceent.org",
      "awa.diatta@gmail.com",
      "jean.yves.diatta@gmail.com",
      "m.sadio@gmail.com",
      "a.diatta.pro@gmail.com",
      "techwebjeanyves@gmail.com",
      "j.f.diop@univ-zig.sn",
      "mbodj.ndoye@orange.sn",
    ];

    for (const email of legitimateEmails) {
      const check = validateRegistrationEmail(email);
      assert.equal(check.valid, true, `L'e-mail légitime doit passer: ${email}`);
      assert.equal(
        registerSchema.safeParse({ ...validBaseRegistration, email }).success,
        true,
        `registerSchema doit accepter: ${email}`
      );
    }
  });

  it("normalise les variantes Gmail/Googlemail pour la détection de doublons sans bloquer loginSchema", () => {
    assert.equal(
      getCanonicalGmailLocalPart("L.U.cas.Berryz+tag@googlemail.com"),
      "lucasberryz"
    );
    assert.equal(
      normalizeEmailForDuplicateCheck("L.U.cas.Berryz+tag@googlemail.com"),
      "lucasberryz@gmail.com"
    );
    assert.equal(getCanonicalGmailLocalPart("awa.diatta@acceent.org"), null);
    assert.equal(
      normalizeEmailForDuplicateCheck("Awa.Diatta@ACCEENT.org"),
      "awa.diatta@acceent.org"
    );

    // loginSchema ne doit pas bloquer un éventuel compte existant avec un alias
    assert.equal(
      loginSchema.safeParse({
        email: "awa+ancien@gmail.com",
        password: "Password1@",
      }).success,
      true
    );
  });
});
