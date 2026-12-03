import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteAssets } from '../../assets';
import SectionHeading from '../common/SectionHeading';
import MediaFrame from '../common/MediaFrame';

export default function GalleryPreviewSection() {
  const previewItems = siteAssets.gallery.slice(0, 3);

  return (
    <section
      aria-labelledby="gallery-preview-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="School Photography"
            title="Campus & Classroom Gallery"
            description="Official NGL School System photographs are managed centrally and will appear here as campus media is uploaded."
            headingId="gallery-preview-heading"
          />
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-sky"
          >
            View Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewItems.map((item) => (
            <div key={item.id} className="flex flex-col">
              <MediaFrame
                src={item.src}
                alt={item.title}
                label={item.title}
                note={item.note}
                aspect="aspect-[4/3]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
