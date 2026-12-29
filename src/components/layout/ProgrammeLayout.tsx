import Image from "next/image";
import { cn } from "@/lib/utils";

export default function ProgrammeLayout({
  className,
  image,
  text = "Découvrir le programme",
  titre,
  description,
  children,
}: {
  className?: string;
  image?: string;
  text?: string;
  titre: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Section 1 — Hero compact & lisible */}
      <section
        className={cn(
          "relative w-full min-h-[300px] sm:min-h-[340px] flex flex-col justify-center items-start overflow-hidden bg-slate-950 text-white py-12 sm:py-16",
          className,
        )}
      >
        {image && (
          <div className="absolute inset-0 z-0">
            <Image
              src={image}
              alt={titre}
              fill
              priority
              className="object-cover brightness-50"
              sizes="100vw"
            />
          </div>
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/55"
        />

        <div className="relative section-container z-10 flex flex-col items-start justify-center text-left text-white space-y-3.5">
          {text ? (
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e6cfe5]">
              {text}
            </span>
          ) : null}
          <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight">
            {titre}
          </h1>
          <p className="max-w-2xl text-slate-200 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </section>

      {/* Section 2 — Contenu essentiel */}
      <section className="relative bg-white py-12 md:py-16 border-t border-slate-200/70">
        <div className="section-container space-y-10 md:space-y-12">
          {children}
        </div>
      </section>
    </>
  );
}
