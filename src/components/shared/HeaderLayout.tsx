import Image from "next/image";
import { cn } from "@/lib/utils";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/Animations";

export default function HeaderLayout({
  className,
  text,
  title,
  description,
  bgImage,
  highlights = [],
  children,
}: {
  className?: string;
  text?: string;
  title: string;
  description: string;
  bgImage?: string;
  highlights?: Array<{ label: string; value: string }>;
  children: React.ReactNode;
}) {
  return (
    <>
      <section
        className={cn(
          "relative w-full min-h-[300px] sm:min-h-[360px] flex flex-col justify-center items-start overflow-hidden bg-slate-950 text-white py-12 sm:py-16",
          className,
        )}
      >
        {bgImage ? (
          <div className="absolute inset-0 z-0">
            <Image
              src={bgImage}
              alt={title}
              fill
              priority
              sizes="100vw"
              className="object-cover brightness-50"
            />
          </div>
        ) : (
          <div className="absolute inset-0 bg-slate-950" />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/55"
        />

        <div className="relative section-container z-10 flex flex-col items-start justify-center text-left text-white space-y-4">
          {text ? (
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#e6cfe5]">
              {text}
            </span>
          ) : null}
          <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="max-w-2xl text-slate-200 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
          {highlights.length > 0 ? (
            <FadeIn delay={0.1} direction="up" className="w-full max-w-3xl pt-2">
              <StaggerContainer
                delay={0.15}
                className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {highlights.map((item) => (
                  <StaggerItem key={item.label}>
                    <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md h-full">
                      <p className="text-base sm:text-lg font-bold text-white">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-200 font-medium">
                        {item.label}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </FadeIn>
          ) : null}
        </div>
      </section>
      {children}
    </>
  );
}
