import { siteConfig } from '../data/siteData';
import { schoolObjectives } from '../data/homeData';
import { siteAssets } from '../assets';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import MediaFrame from '../components/common/MediaFrame';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

const schoolProfile = [
  { label: 'School Name', value: siteConfig.schoolName },
  { label: 'Established', value: siteConfig.established },
  { label: 'Location', value: siteConfig.location },
  { label: 'Education Level', value: siteConfig.educationLevel },
  { label: 'Medium of Instruction', value: siteConfig.medium },
  { label: 'Affiliation Board', value: siteConfig.board },
  { label: 'Matric Groups', value: siteConfig.matricGroups.join(' & ') },
  { label: 'Islamic Education', value: 'Qanoon-e-Shariyat classes' },
];

export default function AboutPage() {
  const campusAsset = siteAssets.aboutCampus;
  const portraitAsset = siteAssets.principalPortrait;

  return (
    <>
      <PageHeader
        title="About Us"
        lead={`Established in ${siteConfig.established} in ${siteConfig.location}, providing English-medium education from Playgroup to Matric.`}
      />

      {/* Institutional Overview & Profile Table */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src={campusAsset.src}
                alt={campusAsset.alt}
                label={campusAsset.label}
                note={campusAsset.note}
                aspect="aspect-[4/3]"
              />
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Overview"
                title="NGL School System, Karachi"
              />
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
                <p>
                  Founded in {siteConfig.established}, NGL School System serves families in
                  Karachi with a structured, English-medium schooling pathway spanning Playgroup
                  through Matriculation.
                </p>
                <p>
                  The school is affiliated with the Board of Secondary Education Karachi (BSEK)
                  for Secondary studies in Science and Computer Science, while Qanoon-e-Shariyat
                  classes provide students with regular Islamic and moral instruction.
                </p>
              </div>

              {/* Verified School Profile Table */}
              <div className="mt-8 border border-rule">
                <dl className="grid grid-cols-1 gap-px bg-rule sm:grid-cols-2">
                  {schoolProfile.map((row) => (
                    <div key={row.label} className="bg-white px-5 py-4">
                      <dt className="text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-navy">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Objectives */}
      <section className="border-y border-rule bg-surface py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our Purpose"
            title="Core School Objectives"
            description="Every stage of education at NGL School System is guided by five core objectives."
          />

          <div className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-5">
            {schoolObjectives.map((item) => (
              <div key={item.number} className="bg-white p-6">
                <span className="font-serif text-xs font-semibold text-sky">
                  {item.number}
                </span>
                <h3 className="mt-2 font-serif text-base font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal's Message Placeholder */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 items-center gap-10 border border-rule bg-surface p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <MediaFrame
                src={portraitAsset.src}
                alt={portraitAsset.alt}
                label={portraitAsset.label}
                note={portraitAsset.note}
                aspect="aspect-[4/5]"
              />
            </div>

            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow="Leadership"
                title="Message from the Principal"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-ink-muted sm:text-base">
                The Principal&apos;s official message will be published here once provided by the
                school administration.
              </p>
              <div className="mt-6 border-t border-rule pt-4">
                <p className="font-serif text-base font-semibold text-navy">
                  Principal
                </p>
                <p className="text-sm text-ink-muted">
                  {siteConfig.schoolName}, {siteConfig.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsBanner />
    </>
  );
}
