import { facilitiesSlots } from '../data/homeData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import MediaFrame from '../components/common/MediaFrame';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        title="Facilities"
        lead="Overview of campus spaces and learning facilities at NGL School System, Karachi."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Campus Spaces"
            title="Verified Facilities Directory"
            description="Detailed descriptions and official photographs of campus facilities will be published here once confirmed by the school administration."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {facilitiesSlots.map((facility) => (
              <article
                key={facility.id}
                className="flex flex-col border border-rule bg-surface/50"
              >
                <MediaFrame
                  src={null}
                  alt={facility.title}
                  label={facility.title}
                  note="Replaceable with official facility photograph"
                  aspect="aspect-[16/10]"
                  className="border-0 border-b border-rule"
                />
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-navy">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted">{facility.status}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsBanner />
    </>
  );
}
