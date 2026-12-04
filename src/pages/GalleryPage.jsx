import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { siteAssets } from '../assets';
import PageHeader from '../components/common/PageHeader';
import MediaFrame from '../components/common/MediaFrame';

const categories = ['All', ...new Set(siteAssets.gallery.map((item) => item.category))];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    selectedCategory === 'All'
      ? siteAssets.gallery
      : siteAssets.gallery.filter((item) => item.category === selectedCategory);

  const lightboxItem =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  const showPrevious = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };
    if (lightboxIndex !== null) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, showPrevious, showNext]);

  return (
    <>
      <PageHeader
        title="Gallery"
        lead="Photographs of students, faculty, and school gatherings at NGL School System, Karachi."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-6 md:flex-row md:items-end">
            <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Browse genuine photographs from school life, student assemblies, Montessori stage
              presentations, and annual ceremonies at NGL School System. Select any photograph to
              view and navigate through the gallery in full size.
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedCategory === category
                      ? 'border-navy bg-navy text-white'
                      : 'border-rule bg-white text-ink-muted hover:border-navy hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, index) => (
              <div
                key={item.id}
                className={`flex flex-col ${
                  item.wide ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                {item.src ? (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
                    aria-label={`View ${item.title}`}
                  >
                    <MediaFrame
                      src={item.src}
                      alt={item.alt || item.title}
                      label={item.title}
                      objectPosition={item.objectPosition}
                      aspect={item.wide ? 'aspect-[20/9]' : 'aspect-[4/3]'}
                      className="transition-colors group-hover:border-navy/40"
                    />
                  </button>
                ) : (
                  <MediaFrame
                    src={null}
                    alt={item.title}
                    label={item.title}
                    note={item.note}
                    aspect="aspect-[4/3]"
                  />
                )}
                <p className="mt-2.5 text-xs font-medium tracking-wider text-sky-dark uppercase">
                  {item.category}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && lightboxItem.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl bg-white"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photograph preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center bg-navy-dark/90 text-white transition-colors hover:bg-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative bg-navy-dark">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt || lightboxItem.title}
                className="max-h-[75vh] w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-navy-dark/80 text-white transition-colors hover:bg-navy"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center bg-navy-dark/80 text-white transition-colors hover:bg-navy"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-end justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-sky-dark uppercase">
                  {lightboxItem.category}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                  {lightboxItem.title}
                </h3>
              </div>
              {visibleItems.length > 1 && (
                <p className="shrink-0 text-xs font-medium text-ink-muted">
                  {lightboxIndex + 1} / {visibleItems.length}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
