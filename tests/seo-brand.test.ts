import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import robots from "@/app/robots";
import { siteRoutes } from "@/lib/seo";

const ROOT = process.cwd();

function collectTsxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectTsxFiles(full));
    } else if (entry.name.endsWith(".tsx")) {
      out.push(full);
    }
  }
  return out;
}

describe("SEO & Mot-clé ACCEENT", () => {
  it("exclut /auteur/, /admin/, /dashboard/, /api/ et /auth/ dans robots.txt", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
    assert.ok(rules.length > 0);
    for (const rule of rules) {
      const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow];
      for (const prefix of ["/api/", "/admin/", "/auteur/", "/dashboard/", "/auth/"]) {
        assert.ok(
          disallow.includes(prefix),
          `La règle robots devrait exclure ${prefix}`
        );
      }
    }
  });

  it("n'injecte aucun hrefLang codé en dur vers l'accueil dans layout.tsx", () => {
    const layoutSource = fs.readFileSync(
      path.join(ROOT, "src/app/layout.tsx"),
      "utf8"
    );
    assert.equal(/hrefLang=/i.test(layoutSource), false);
  });

  it("évite toute balise <main> imbriquée dans les pages publiques sous (main)", () => {
    const mainDir = path.join(ROOT, "src/app/(main)");
    const files = collectTsxFiles(mainDir).filter(
      (f) => path.basename(f) !== "layout.tsx"
    );
    for (const file of files) {
      const source = fs.readFileSync(file, "utf8");
      assert.equal(
        /<main[\s>]/.test(source),
        false,
        `Balise <main> imbriquée détectée dans ${path.relative(ROOT, file)}`
      );
    }
  });

  it("inclut ACCEENT dans le H1 et tous les H2 visibles de la page d'accueil sans doublon d'ID", () => {
    const homeSource = fs.readFileSync(
      path.join(ROOT, "src/app/(main)/page.tsx"),
      "utf8"
    );
    const h1Matches = [...homeSource.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(
      (m) => m[1]
    );
    assert.equal(h1Matches.length, 1);
    assert.match(h1Matches[0], /ACCEENT/);

    const h2Matches = [...homeSource.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(
      (m) => m[1]
    );
    assert.equal(h2Matches.length, 3);
    for (const h2 of h2Matches) {
      assert.match(h2, /ACCEENT/, `H2 d'accueil sans ACCEENT: ${h2}`);
    }
    assert.equal(/id="partenaires-heading"/.test(homeSource), false);

    for (const relPath of [
      "src/components/actualites/HomeActualitesSection.tsx",
      "src/components/shared/TestimonialsSection.tsx",
      "src/components/shared/Partenaires.tsx",
      "src/components/shared/contact/Contact.tsx",
    ]) {
      const sectionSource = fs.readFileSync(path.join(ROOT, relPath), "utf8");
      const headings = [
        ...sectionSource.matchAll(/<(?:h2|HeadingTag)[^>]*>([\s\S]*?)<\/(?:h2|HeadingTag)>/g),
      ].map((m) => m[1]);
      assert.ok(headings.length >= 1, `Aucun titre trouvé dans ${relPath}`);
      for (const heading of headings) {
        assert.match(heading, /ACCEENT/, `Titre sans ACCEENT dans ${relPath}`);
      }
    }
  });

  it("rend un H1 explicite sur la page /contact", () => {
    const contactPageSource = fs.readFileSync(
      path.join(ROOT, "src/app/(main)/contact/page.tsx"),
      "utf8"
    );
    assert.match(contactPageSource, /headingAs="h1"/);
  });

  it("synchronise la route /espace dans siteRoutes et proxy.ts sans reliquat /images", () => {
    const paths = siteRoutes.map((r) => r.path);
    assert.equal(paths.includes("/espace"), true);
    assert.equal(paths.includes("/images"), false);

    const proxySource = fs.readFileSync(
      path.join(ROOT, "src/proxy.ts"),
      "utf8"
    );
    assert.match(proxySource, /"\/espace"/);
    assert.equal(/"\/images"/.test(proxySource), false);
  });
});
