import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryCategory, GalleryItem } from '../types/portfolio';
import { SafeImage } from './SafeImage';
import { SectionHeader } from './SectionHeader';

interface GallerySectionProps {
  gallery: GalleryItem[];
}

const CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Conference',
  'Seminar',
  'Workshop',
  'Campus Activity',
];

export function GallerySection({ gallery }: GallerySectionProps) {
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All' ? gallery : gallery.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (visibleItems.length === 0) {
        return;
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activeItem =
    lightboxIndex !== null && visibleItems[lightboxIndex]
      ? visibleItems[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="reveal-section py-20 lg:py-28 bg-slate-50/70 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          index="06"
          label="Gallery"
          title="Conferences, Seminars & Campus Moments"
          description="Editorial showcase of academic events, workshops, and institutional life. Replace placeholder captions and photos directly in Edit Profile."
          action={
            <div
              role="tablist"
              aria-label="Filter gallery images"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
            >
              {CATEGORIES.map((category) => {
                const isActive = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFilter(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 ${
                      isActive
                        ? 'bg-white text-royal-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        {visibleItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
            No photographs in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {visibleItems.map((item, idx) => {
              const isWide = filter === 'All' && item.aspect === 'wide';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full view for ${item.title}`}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-700 focus-visible:ring-offset-2 ${
                    isWide
                      ? 'md:col-span-7 aspect-[16/10]'
                      : 'md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[340px]'
                  }`}
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Measured contrast scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-slate-900 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-200 mb-1.5">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.eventDate}</span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200/90 line-clamp-1">
                      {item.venue}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
                }}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                }}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col gap-4"
          >
            <div className="rounded-xl overflow-hidden bg-slate-900 max-h-[70vh] flex items-center justify-center">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-white px-1">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs text-slate-300 mb-1">
                  <span>{activeItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeItem.eventDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.venue}</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  {activeItem.caption}
                </p>
              </div>
              <div className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                {lightboxIndex + 1} / {visibleItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
