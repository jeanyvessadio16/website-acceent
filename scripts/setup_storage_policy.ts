import dotenv from "dotenv";
dotenv.config();

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

async function main() {
  console.log("Configuration des politiques RLS durcies du bucket Supabase 'news-images'...");
  console.log("DATABASE_URL:", process.env.DATABASE_URL ? "Trouvée" : "Manquante");

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    // 1. S'assurer que le bucket 'news-images' existe et est public (lecture seule)
    await prisma.$executeRawUnsafe(`
      INSERT INTO storage.buckets (id, name, public)
      VALUES ('news-images', 'news-images', true)
      ON CONFLICT (id) DO UPDATE SET public = true;
    `);
    console.log("Bucket 'news-images' vérifié et configuré en public (lecture).");

    // 2. Supprimer les anciennes politiques permissives et existantes avant recréation
    await prisma.$executeRawUnsafe(`
      DROP POLICY IF EXISTS "Allow public uploads to news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Allow public select from news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Allow public update to news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Allow public delete from news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Staff insert news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Staff update news-images" ON storage.objects;
      DROP POLICY IF EXISTS "Staff delete news-images" ON storage.objects;
    `);

    // 3. Lecture publique uniquement ; écriture/modification/suppression réservées au staff
    await prisma.$executeRawUnsafe(`
      CREATE POLICY "Allow public select from news-images"
      ON storage.objects FOR SELECT
      TO public
      USING (bucket_id = 'news-images');
    `);

    await prisma.$executeRawUnsafe(`
      CREATE POLICY "Staff insert news-images"
      ON storage.objects FOR INSERT
      TO authenticated
      WITH CHECK (bucket_id = 'news-images' AND public.is_staff_user());
    `);

    await prisma.$executeRawUnsafe(`
      CREATE POLICY "Staff update news-images"
      ON storage.objects FOR UPDATE
      TO authenticated
      USING (bucket_id = 'news-images' AND public.is_staff_user())
      WITH CHECK (bucket_id = 'news-images' AND public.is_staff_user());
    `);

    await prisma.$executeRawUnsafe(`
      CREATE POLICY "Staff delete news-images"
      ON storage.objects FOR DELETE
      TO authenticated
      USING (bucket_id = 'news-images' AND public.is_staff_user());
    `);

    console.log("✅ Politiques RLS durcies créées avec succès pour le bucket 'news-images' !");
  } catch (error) {
    console.error("Erreur lors de la configuration des politiques RLS :", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main();
