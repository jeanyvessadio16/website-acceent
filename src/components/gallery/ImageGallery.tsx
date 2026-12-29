"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORY_LABELS,
  type GalleryCategory,
  type GalleryImageItem,
} from "@/data/gallery-images";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: GalleryImageItem[];
}

type FilterOption = "ALL" | GalleryCategory;

const FILTER_OPTIONS: Array<{ value: FilterOption; label: string }> = [
  { value: "ALL", label: "Toutes" },
  { value: "INTERIEURS", label: GALLERY_CATEGORY_LABELS.INTERIEURS },
  { value: "EXTERIEURS", label: GALLERY_CATEGORY_LABELS.EXTERIEURS },
];

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("ALL");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "ALL") return images;
    return images.filter((img) => img.category === selectedCategory);
  }, [images, selectedCategory]);

  const activeImage =
    activeIndex !== null && activeIndex >= 0 && activeIndex < filteredImages.length
      ? filteredImages[activeIndex]
      : null;

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowLeft") {
        showPrevious();
      } else if (e.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, showPrevious, showNext]);

  return (
    <div className="space-y-5">
      {/* Filtres par espace */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filtrer les images de l'Espace ACCEENT"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = selectedCategory === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(option.value);
                  setActiveIndex(null);
                }}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-primary/40 hover:text-primary"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-slate-500">
          {filteredImages.length} photo{filteredImages.length > 1 ? "s" : ""}
        </span>
      </div>

      {/* Grille d'images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredImages.map((item, index) => (
          <figure
            key={item.id}
            className="group rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-primary/40 transition-all duration-200 flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-primary"
              aria-label={`Agrandir : ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <span
                aria-hidden
                className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-slate-950/75 backdrop-blur-xs text-white text-[11px] font-semibold"
              >
                {GALLERY_CATEGORY_LABELS[item.category]}
              </span>
              <span
                aria-hidden
                className="absolute bottom-3 right-3 size-8 rounded-full bg-white/90 text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
              >
                <Expand className="size-3.5" />
              </span>
            </button>

            <figcaption className="p-4 sm:p-5 flex flex-col gap-1.5 flex-grow">
              <h2 className="text-base font-bold text-slate-900 leading-snug">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Visionneuse Lightbox */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Fermer l'image"
              className="absolute top-3 right-3 z-10 size-9 rounded-full bg-slate-950/75 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <div className="relative w-full aspect-[16/10] bg-slate-900">
              <Image
                src={activeImage.src}
                alt={activeImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 896px"
                priority
              />

              {filteredImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Image précédente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Image suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 size-10 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-100">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-primary">
                  {GALLERY_CATEGORY_LABELS[activeImage.category]}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {activeImage.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {activeImage.description}
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-400 shrink-0">
                {activeIndex + 1} / {filteredImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
