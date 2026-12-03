import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { siteAssets } from '../assets';
import PageHeader from '../components/common/PageHeader';
import MediaFrame from '../components/common/MediaFrame';

const categories = ['All', ...new Set(siteAssets.gallery.map((item) => item.category))];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems =
    selectedCategory === 'All'
      ? siteAssets.gallery
      : siteAssets.gallery.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    if (lightboxItem) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem]);

  return (
    <>
      <PageHeader
        title="Gallery"
        lead="Official campus, classroom, and student activity photographs from NGL School System."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-6 md:flex-row md:items-end">
            <p className="max-w-xl text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              Only verified photographs from NGL School System will be displayed in this gallery.
              Placeholders below mark where official school imagery can be added through{' '}
              <code className="bg-surface px-1.5 py-0.5 text-xs text-navy">src/assets/index.js</code>.
            </p>

            {/* Clean Category Filter */}
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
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
            {visibleItems.map((item) => (
              <div key={item.id} className="flex flex-col">
                {item.src ? (
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="block w-full cursor-pointer text-left"
                    aria-label={`View ${item.title}`}
                  >
                    <MediaFrame
                      src={item.src}
                      alt={item.title}
                      label={item.title}
                      aspect="aspect-[4/3]"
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
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/90 p-4"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl bg-white"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photograph preview"
              className="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center bg-navy-dark text-white hover:bg-navy"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.title}
              className="max-h-[75vh] w-full bg-navy-dark object-contain"
            />
            <div className="p-5">
              <p className="text-xs font-semibold tracking-wider text-sky-dark uppercase">
                {lightboxItem.category}
              </p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-navy">
                {lightboxItem.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
