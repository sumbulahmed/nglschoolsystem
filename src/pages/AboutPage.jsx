import { siteConfig, contactDetails } from '../data/siteData';
import { schoolObjectives, aboutPhilosophyItems } from '../data/homeData';
import { siteAssets } from '../assets';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import MediaFrame from '../components/common/MediaFrame';
import PrincipalMessageSection from '../components/common/PrincipalMessageSection';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

const schoolProfile = [
  { label: 'School Name', value: siteConfig.schoolName },
  { label: 'Established', value: siteConfig.established },
  { label: 'Principal', value: siteConfig.principal },
  { label: 'Education', value: siteConfig.educationLevel },
  { label: 'Medium of Instruction', value: siteConfig.medium },
  { label: 'Education Board', value: siteConfig.board },
  { label: 'Matric Groups', value: siteConfig.matricGroups.join(' & ') },
  { label: 'Islamic Education', value: 'Qanoon-e-Shariyat classes' },
];

export default function AboutPage() {
  const campusAsset = siteAssets.aboutCampus;
  const logoAsset = siteAssets.schoolLogo;

  return (
    <>
      <PageHeader
        title="About Us"
        lead={`Established in ${siteConfig.established} in ${siteConfig.area}, providing English-medium education from ${siteConfig.educationLevel}.`}
      />

      {/* Institutional Overview & Verified Profile */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src={campusAsset.src}
                alt={campusAsset.alt}
                label={campusAsset.label}
                objectPosition={campusAsset.objectPosition}
                aspect="aspect-[4/3]"
              />

              {/* Institutional Crest & Address Card */}
              <div className="mt-6 flex items-center gap-4 border border-rule bg-surface p-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-rule bg-white p-1.5">
                  <img
                    src={logoAsset.src}
                    alt={logoAsset.alt}
                    width="64"
                    height="64"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <p className="font-serif text-base font-semibold text-navy">
                    {siteConfig.schoolName}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-sky-dark">
                    Established {siteConfig.established} · {siteConfig.boardShort}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {contactDetails.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Overview"
                title="NGL School System, Karachi"
              />
              <div className="mt-5 space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
                <p>
                  Established in {siteConfig.established} in Orangi Town, Karachi, NGL School
                  System provides English-medium schooling from Montessori through Matric. Our
                  academic structure guides students from Playgroup, Montessori Reception,
                  Montessori 1, and Montessori Advance into Primary, Middle, and Secondary
                  classes.
                </p>
                <p>
                  At the Secondary level, the school is affiliated with the{' '}
                  {siteConfig.board} and offers both Science and Computer Science groups for
                  Matriculation. Alongside core academic subjects, regular Qanoon-e-Shariyat
                  classes give students a grounded foundation in Islamic teachings and everyday
                  moral conduct.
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

      {/* Educational Philosophy, Islamic Values & Personality Development */}
      <section className="border-y border-rule bg-surface py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our Approach"
            title="Educational Philosophy & Core Values"
            description="Combining disciplined English-medium academics with Islamic values and balanced personal growth."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {aboutPhilosophyItems.map((item) => (
              <article
                key={item.title}
                className="flex flex-col border border-rule border-t-2 border-t-navy bg-white p-6 sm:p-7"
              >
                <p className="text-xs font-semibold tracking-[0.12em] text-sky-dark uppercase">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* School Objectives */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="Our Purpose"
            title="Core School Objectives"
            description="Five clear objectives guide teaching, student mentorship, and school life at NGL School System."
          />

          <div className="mt-10 grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-5">
            {schoolObjectives.map((item) => (
              <div key={item.number} className="bg-surface/60 p-6">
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

      {/* A Message from the Principal */}
      <PrincipalMessageSection />

      <AdmissionsBanner />
    </>
  );
}
