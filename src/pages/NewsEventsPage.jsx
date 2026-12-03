import { newsPlaceholderSlots } from '../data/homeData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

export default function NewsEventsPage() {
  return (
    <>
      <PageHeader
        title="News & Events"
        lead="Official circulars, school announcements, and campus events from NGL School System."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Notice Board"
            title="Announcements & Updates"
            description="Verified notices and school event updates will be posted here as they are issued by the administration."
          />

          <div className="mt-10 divide-y divide-rule border-y border-rule">
            {newsPlaceholderSlots.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <span className="inline-block border border-rule bg-surface px-3 py-1 text-xs font-semibold tracking-wider text-navy uppercase">
                    {item.category}
                  </span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-serif text-xl font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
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
