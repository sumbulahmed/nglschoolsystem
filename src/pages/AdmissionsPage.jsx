import { ArrowRight } from 'lucide-react';
import { admissionsContent, siteConfig } from '../data/siteData';
import { montessoriLevels } from '../data/homeData';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';

/**
 * Admissions Page — strictly limited to the confirmed direct-contact notice
 * and Contact Us link. No fee structures, requirements, required documents,
 * age criteria, or admission eligibility details are published.
 */
export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        title="Admissions"
        lead="Admission inquiries for NGL School System, Orangi Town, Karachi."
      />

      <section className="bg-white py-16 sm:py-22">
        <div className="section-container">
          <div className="mx-auto max-w-2xl border border-rule bg-surface p-8 sm:p-12">
            <div className="border-l-2 border-gold pl-5">
              <h2 className="font-serif text-2xl font-semibold text-navy sm:text-[1.875rem]">
                {admissionsContent.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {admissionsContent.message}
              </p>
            </div>

            <div className="mt-8 pl-5">
              <Button to={admissionsContent.ctaTo} variant="gold" size="lg">
                {admissionsContent.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* Factual Academic Scope Summary (No fees, requirements, age criteria, or eligibility details) */}
          <div className="mx-auto mt-12 max-w-2xl border-t border-rule pt-10">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-sky-dark uppercase">
              Academic Scope Offered
            </h3>
            <dl className="mt-5 divide-y divide-rule border-y border-rule text-sm">
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                <dt className="font-medium text-navy">Education</dt>
                <dd className="text-ink-muted sm:col-span-2">{siteConfig.educationLevel}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                <dt className="font-medium text-navy">Montessori Levels</dt>
                <dd className="text-ink-muted sm:col-span-2">
                  {montessoriLevels.map((level) => level.name).join(', ')}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                <dt className="font-medium text-navy">Matric Groups</dt>
                <dd className="text-ink-muted sm:col-span-2">
                  {siteConfig.matricGroups.join(' and ')} ({siteConfig.board})
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                <dt className="font-medium text-navy">Medium of Instruction</dt>
                <dd className="text-ink-muted sm:col-span-2">{siteConfig.medium}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                <dt className="font-medium text-navy">Islamic Education</dt>
                <dd className="text-ink-muted sm:col-span-2">Qanoon-e-Shariyat classes</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
