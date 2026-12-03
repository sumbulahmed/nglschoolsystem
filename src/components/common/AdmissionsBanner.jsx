import { ArrowRight } from 'lucide-react';
import { admissionsContent } from '../../data/siteData';
import Button from './Button';

/**
 * Reusable Admissions CTA band strictly limited to the verified
 * admissions notice and direct contact call to action.
 */
export default function AdmissionsBanner() {
  return (
    <section
      aria-labelledby="admissions-cta-heading"
      className="bg-navy text-white"
    >
      <div className="section-container py-14 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-6 border-l-2 border-gold pl-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2
              id="admissions-cta-heading"
              className="font-serif text-2xl font-semibold text-white sm:text-[1.75rem]"
            >
              {admissionsContent.heading}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-200 sm:text-base">
              {admissionsContent.message}
            </p>
          </div>

          <div className="shrink-0">
            <Button to={admissionsContent.ctaTo} variant="gold" size="lg">
              {admissionsContent.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
