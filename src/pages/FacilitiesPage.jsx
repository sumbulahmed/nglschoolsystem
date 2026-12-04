import {
  BookOpen,
  Layers,
  Atom,
  Cpu,
  BookMarked,
  ShieldCheck,
  Lightbulb,
} from 'lucide-react';
import { learningOfferings } from '../data/homeData';
import { siteConfig } from '../data/siteData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import AdmissionsBanner from '../components/common/AdmissionsBanner';

const iconMap = {
  BookOpen,
  Layers,
  Atom,
  Cpu,
  BookMarked,
  ShieldCheck,
  Lightbulb,
};

export default function FacilitiesPage() {
  const leadOffering = learningOfferings.find((item) => item.featured);
  const gridOfferings = learningOfferings.filter((item) => !item.featured);
  const LeadIcon = leadOffering ? iconMap[leadOffering.icon] || BookOpen : BookOpen;

  return (
    <>
      <PageHeader
        title="Learning & Development"
        breadcrumb="Learning & Development"
        lead={`An overview of what ${siteConfig.schoolName} offers to support academic growth, moral guidance, and student development from ${siteConfig.educationLevel}.`}
      />

      {/* Primary Offerings — Editorial Icon & Typography Directory */}
      <section aria-labelledby="offerings-heading" className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <SectionHeading
            eyebrow="What We Offer"
            title="Educational Programs & Learning Environment"
            description="Every part of school life at NGL School System is centered on clear English-medium teaching, Islamic and moral values, and steady personal growth."
            headingId="offerings-heading"
          />

          {/* Lead Overarching Offering: English Medium Education */}
          {leadOffering && (
            <article className="mt-10 border border-rule border-l-4 border-l-gold bg-surface p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
                <span
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-navy/15 bg-white text-navy"
                  aria-hidden="true"
                >
                  <LeadIcon className="h-5 w-5" strokeWidth={1.65} />
                </span>
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold tracking-[0.12em] text-sky-dark uppercase">
                    {leadOffering.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy sm:text-2xl">
                    {leadOffering.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-muted sm:text-base">
                    {leadOffering.description}
                  </p>
                </div>
              </div>
            </article>
          )}

          {/* Balanced 6-Item Ruled Directory (2 cols on tablet, 3 cols on desktop — zero orphan cells) */}
          <div className="mt-6 grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
            {gridOfferings.map((item) => {
              const Icon = iconMap[item.icon] || BookOpen;
              return (
                <article
                  key={item.id}
                  className="flex flex-col bg-white p-6 sm:p-8"
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-rule bg-surface text-navy"
                    aria-hidden="true"
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={1.65} />
                  </span>

                  <p className="mt-5 text-[11px] font-semibold tracking-[0.12em] text-sky-dark uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Honest Institutional Summary Strip */}
      <section className="border-t border-rule bg-surface py-14 sm:py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 divide-y divide-rule border border-rule bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-sky-dark uppercase">
                Academic Continuity
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold text-navy">
                {siteConfig.educationLevel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                A structured educational pathway from Playgroup and Montessori years through Primary, Middle, and Secondary schooling.
              </p>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-sky-dark uppercase">
                Board Affiliation
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold text-navy">
                {siteConfig.boardShort}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Secondary Matriculation offered in both Science and Computer Science groups under the {siteConfig.board}.
              </p>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-sky-dark uppercase">
                Values &amp; Guidance
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold text-navy">
                Qanoon-e-Shariyat
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Regular Islamic education classes integrated with discipline, moral character, and overall personality development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <AdmissionsBanner />
    </>
  );
}
