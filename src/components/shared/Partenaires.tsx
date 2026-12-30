import type { CSSProperties } from "react";
import Image from "next/image";
import { Card } from "../ui/card";
import { partenaires as staticPartenaires } from "@/data/partenaires";
import { isOptimizableImageUrl, isSafeUrl } from "@/lib/constants/platform";

export interface PublicPartnerItem {
  id: string | number;
  name: string;
  logo: string;
  description: string;
  website?: string | null;
}

interface PartenaireProps {
  items?: PublicPartnerItem[];
}

function PartnerCard({
  partenaire,
  isDuplicate = false,
}: {
  partenaire: PublicPartnerItem;
  isDuplicate?: boolean;
}) {
  const hasWebsite = Boolean(
    partenaire.website && partenaire.website !== "#" && isSafeUrl(partenaire.website)
  );
  const canOptimize = isOptimizableImageUrl(partenaire.logo);

  return (
    <Card className="w-44 flex-none border border-slate-200/80 bg-white/95 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.3)] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg md:w-52">
      <div className="flex h-full flex-col p-3.5">
        <div className="mb-3 flex items-center gap-2.5">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-950/5 ring-1 ring-slate-900/5 overflow-hidden p-1">
            {canOptimize ? (
              <Image
                src={partenaire.logo}
                alt={partenaire.name}
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={partenaire.logo}
                alt={partenaire.name}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 object-contain"
              />
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <h3 className="truncate text-sm font-semibold text-slate-950">
              {partenaire.name}
            </h3>
            <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
              {partenaire.description}
            </p>
          </div>
        </div>

        {hasWebsite && (
          <div className="mt-auto space-y-3">
            <div className="h-px bg-slate-200/80" />
            <a
              href={partenaire.website || "#"}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isDuplicate ? -1 : undefined}
              className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
            >
              Visiter
            </a>
          </div>
        )}
      </div>
    </Card>
  );
}

export default function Partenaire({ items }: PartenaireProps) {
  const sourceList: PublicPartnerItem[] =
    items && items.length > 0 ? items : staticPartenaires;
  const repeatCount = Math.max(1, Math.ceil(8 / sourceList.length));
  const marqueeItems = Array.from({ length: repeatCount }, (_, copyIndex) =>
    sourceList.map((partenaire) => ({
      partenaire,
      uniqueKey: `${copyIndex}-${partenaire.id}`,
    }))
  ).flat();
  const durationSeconds = Math.max(24, Math.round(marqueeItems.length * 2.2));

  return (
    <div className="space-y-8">
      <div className="mx-auto max-w-2xl text-center space-y-2.5">
        <span className="text-xs font-bold uppercase tracking-wider text-primary block">
          Écosystème
        </span>
        <h2
          id="partenaires-heading"
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-950 tracking-tight"
        >
          Les partenaires d&apos;ACCEENT
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Nos partenaires sont des acteurs clés qui soutiennent la mission d&apos;ACCEENT à Ziguinchor et en Casamance.
        </p>
      </div>

      <div
        className="partner-marquee relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 py-6"
        style={{ "--partner-speed": `${durationSeconds}s` } as CSSProperties}
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-slate-50 to-transparent" />

        <div className="partner-track">
          <div className="partner-group">
            {marqueeItems.map(({ partenaire, uniqueKey }) => (
              <PartnerCard key={`p1-${uniqueKey}`} partenaire={partenaire} />
            ))}
          </div>
          <div className="partner-group" aria-hidden="true">
            {marqueeItems.map(({ partenaire, uniqueKey }) => (
              <PartnerCard
                key={`p2-${uniqueKey}`}
                partenaire={partenaire}
                isDuplicate
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
