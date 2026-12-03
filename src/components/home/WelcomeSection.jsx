import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homeIntroData } from '../../data/homeData';
import SectionHeading from '../common/SectionHeading';

export default function WelcomeSection() {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow={homeIntroData.eyebrow}
              title={homeIntroData.heading}
              headingId="welcome-heading"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-4 text-[15px] leading-[1.75] text-ink-muted sm:text-base">
              {homeIntroData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 border-t border-rule pt-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-sky"
              >
                Read more about NGL School System
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
