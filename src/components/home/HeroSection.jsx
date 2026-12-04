import { ArrowRight } from 'lucide-react';
import { homeHeroData } from '../../data/homeData';
import { admissionsContent } from '../../data/siteData';
import { siteAssets } from '../../assets';
import Button from '../common/Button';
import MediaFrame from '../common/MediaFrame';

export default function HeroSection() {
  const campusAsset = siteAssets.heroCampus;

  return (
    <section aria-labelledby="hero-heading">
      {/* Main Navy Institutional Band */}
      <div className="bg-navy text-white">
        <div className="section-container py-14 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.14em] text-gold uppercase">
                  {homeHeroData.eyebrow}
                </p>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]"
              >
                {homeHeroData.heading}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-[17px]">
                {homeHeroData.lead}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button to={admissionsContent.ctaTo} variant="gold" size="lg">
                  {admissionsContent.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/academics" variant="outlineLight" size="lg">
                  Explore Academics
                </Button>
              </div>
            </div>

            {/* Official School Photograph Frame */}
            <div className="lg:col-span-6">
              <MediaFrame
                src={campusAsset.src}
                alt={campusAsset.alt}
                label={campusAsset.label}
                objectPosition={campusAsset.objectPosition}
                aspect="aspect-[4/3]"
                theme="dark"
                eager
              />
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Fact Ledger Strip */}
      <div className="border-b border-rule bg-surface">
        <div className="section-container">
          <dl className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
            {homeHeroData.facts.map((fact) => (
              <div key={fact.label} className="bg-surface px-4 py-5 first:pl-0 sm:px-6">
                <dt className="text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 font-serif text-base font-semibold text-navy sm:text-lg">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
