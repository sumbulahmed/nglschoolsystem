import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteAssets } from '../../assets';
import SectionHeading from '../common/SectionHeading';
import MediaFrame from '../common/MediaFrame';

export default function GalleryPreviewSection() {
  const previewIds = [
    'gallery-campus-group',
    'gallery-montessori-stage',
    'gallery-certificate-ceremony',
  ];
  const previewItems = previewIds
    .map((id) => siteAssets.gallery.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <section
      aria-labelledby="gallery-preview-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="School Life"
            title="Campus & Student Gallery"
            description="Highlights from student assemblies, early years activities, and annual school ceremonies at NGL School System."
            headingId="gallery-preview-heading"
          />
          <Link
            to="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-sky"
          >
            View Full Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewItems.map((item) => (
            <div key={item.id} className="flex flex-col">
              <MediaFrame
                src={item.src}
                alt={item.alt || item.title}
                label={item.title}
                objectPosition={item.objectPosition}
                aspect="aspect-[4/3]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
