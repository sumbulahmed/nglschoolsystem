import { siteConfig } from '../data/siteData';
import { montessoriLevels, schoolDivisions } from '../data/homeData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

export default function AcademicsPage() {
  return (
    <>
      <PageHeader
        title="Academics"
        lead={`English-medium education from ${siteConfig.educationLevel}, affiliated with the ${siteConfig.board}.`}
      />

      {/* Montessori Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Early Childhood Education"
            title="Montessori Section"
            description="Our Montessori programme introduces young learners to school life through four structured stages."
          />

          <div className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {montessoriLevels.map((level) => (
              <div key={level.name} className="bg-surface p-6">
                <span className="font-serif text-xs font-semibold text-sky">
                  Stage {level.step}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-navy">
                  {level.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {level.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Primary, Middle & Secondary */}
      <section className="border-y border-rule bg-surface py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="School Divisions"
            title="Primary, Middle, and Secondary Education"
            description="Structured progression leading to Secondary Matriculation examinations under BSEK Karachi."
          />

          <div className="mt-10 space-y-6">
            {schoolDivisions.map((division) => (
              <div
                key={division.id}
                className="grid grid-cols-1 gap-4 border border-rule bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold tracking-[0.12em] text-sky-dark uppercase">
                    {division.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
                    {division.title}
                  </h3>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-[15px] leading-relaxed text-ink-muted">
                    {division.description}
                  </p>

                  {division.groups && (
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-rule pt-5 sm:grid-cols-2">
                      <div className="border-l-2 border-navy bg-surface px-4 py-3">
                        <p className="font-serif text-base font-semibold text-navy">
                          Science Group
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          Matriculation stream under the Board of Secondary Education Karachi (BSEK).
                        </p>
                      </div>
                      <div className="border-l-2 border-sky bg-surface px-4 py-3">
                        <p className="font-serif text-base font-semibold text-navy">
                          Computer Science Group
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                          Matriculation stream under the Board of Secondary Education Karachi (BSEK).
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* English Medium & Qanoon-e-Shariyat */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 divide-y divide-rule border border-rule md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-sky-dark uppercase">
                Language & Affiliation
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                English-Medium & BSEK Karachi
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                All academic instruction is conducted in English, supporting clarity in reading,
                writing, and subject comprehension from Playgroup through Matriculation. At the
                Secondary level, students prepare for board examinations conducted by the{' '}
                {siteConfig.board}.
              </p>
            </div>

            <div className="p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-sky-dark uppercase">
                Islamic Education
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                Qanoon-e-Shariyat Classes
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                In alignment with our commitment to Islamic and moral values, NGL School System
                holds Qanoon-e-Shariyat classes to strengthen students&apos; understanding of
                Islamic principles, character, and respectful conduct alongside their academic
                studies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsBanner />
    </>
  );
}
