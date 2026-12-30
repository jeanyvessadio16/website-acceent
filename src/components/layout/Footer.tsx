// Pieds de page ou footer

import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { programmes } from "@/data/footer/programmes";
import { mediaLinks } from "@/data/footer/link-media";
import { CookieSettingsButton } from "@/components/shared/CookieSettingsButton";
import { NewsletterSubscribeForm } from "@/components/shared/NewsletterSubscribeForm";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="section-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Logo et mission */}
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white/10 px-3 py-2 ring-1 ring-white/15 transition-colors hover:bg-white/15"
            >
              <Image
                src="/logo/logo-acceent.png"
                alt="Logo ACCEENT"
                width={160}
                height={52}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Action pour la Contribution Collective pour l&apos;Éducation, l&apos;Entrepreneuriat et le Numérique des Territoires à Ziguinchor, Sénégal.
            </p>
          </div>

          {/* Navigation utile */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              L&apos;association
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-slate-400 transition-colors hover:text-white">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/actualites" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Actualités
                </Link>
              </li>
              <li>
                <Link href="/evenements" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Événements
                </Link>
              </li>
              <li>
                <Link href="/espace" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Notre espace
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Espace membre
                </Link>
              </li>
            </ul>
          </div>

          {/* Programmes */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Nos pôles
            </h3>
            <ul className="mt-4 space-y-2.5">
              {programmes.map((programme) => (
                <li key={programme.name}>
                  <Link
                    href={programme.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {programme.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Réseaux */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Contact
              </h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#d8b4d7] mt-0.5" aria-hidden />
                  <span className="text-sm text-slate-400">
                    Quartier Santhiaba, Ziguinchor, Sénégal
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#d8b4d7]" aria-hidden />
                  <a
                    href="tel:+221761417070"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    +221 76 141 70 70
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#d8b4d7]" aria-hidden />
                  <a
                    href="mailto:info@acceent.org"
                    className="text-sm text-slate-400 transition-colors hover:text-[#d8b4d7]"
                  >
                    info@acceent.org
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                Suivez-nous
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {mediaLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-9 w-9 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-[#836182] hover:ring-[#836182]"
                    aria-label={link.name}
                  >
                    <Image
                      src={link.icon}
                      alt={link.name}
                      width={18}
                      height={18}
                      className="h-4 w-4 object-contain brightness-0 invert"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bandeau Newsletter */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-md space-y-1">
            <h3 className="text-base font-bold text-white">Restez informé·e des actions ACCEENT</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Recevez nos appels à candidatures et prochains ateliers et forums à Ziguinchor.
            </p>
          </div>
          <div className="w-full lg:max-w-md">
            <NewsletterSubscribeForm variant="dark" compact />
          </div>
        </div>

        {/* Ligne de séparation et Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs sm:text-sm text-slate-400">
            © {currentYear} ACCEENT. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-400">
            <Link href="/cgu" className="transition-colors hover:text-white">
              CGU
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="transition-colors hover:text-white"
            >
              Politique de confidentialité
            </Link>
            <CookieSettingsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
