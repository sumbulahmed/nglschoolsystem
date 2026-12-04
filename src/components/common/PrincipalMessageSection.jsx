import { Quote } from 'lucide-react';
import { principalMessageData } from '../../data/homeData';
import { siteAssets } from '../../assets';
import SectionHeading from './SectionHeading';

/**
 * Editorial "A Message from the Principal" section featuring Principal Mehreen Shakeel's
 * verified portrait photograph, full institutional message, and signature treatment.
 */
export default function PrincipalMessageSection({ background = 'tint' }) {
  const portrait = siteAssets.principalPortrait;
  const sectionBg =
    background === 'white'
      ? 'border-t border-rule bg-white'
      : 'border-t border-rule bg-navy-soft/65';

  return (
    <section
      aria-labelledby="principal-message-heading"
      className={`${sectionBg} py-16 sm:py-20`}
    >
      <div className="section-container">
        <div className="overflow-hidden border border-rule border-t-2 border-t-gold bg-white shadow-xs">
          <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Principal Portrait Column */}
            <div className="mx-auto w-full max-w-[320px] sm:max-w-[340px] lg:col-span-4 lg:max-w-none">
              <div className="relative">
                {/* Subtle institutional accent border */}
                <div
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-full w-full border border-gold/60 sm:block"
                  aria-hidden="true"
                />
                <figure className="relative overflow-hidden border border-rule bg-surface">
                  <img
                    src={portrait.src}
                    alt={portrait.alt}
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="1000"
                    className={`aspect-[4/5] w-full object-cover ${portrait.objectPosition || 'object-top'}`}
                  />
                  <figcaption className="border-t border-rule bg-navy px-4 py-3 text-center">
                    <p className="font-serif text-sm font-semibold tracking-wide text-white">
                      {principalMessageData.name}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium tracking-wider text-gold uppercase">
                      {principalMessageData.designation}
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Principal Message Column */}
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow={principalMessageData.eyebrow}
                title={principalMessageData.heading}
                headingId="principal-message-heading"
              />

              <div className="relative mt-6 border-l-2 border-gold/70 pl-5 sm:pl-6">
                <Quote
                  className="mb-3 h-6 w-6 text-gold/80"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />

                <div className="space-y-4 text-[15px] leading-[1.8] text-ink-muted sm:text-base">
                  {principalMessageData.paragraphs.map((paragraph, index) => (
                    <p key={index} className={index === 0 ? 'text-ink' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Signature & Attribution Block */}
              <div className="mt-8 flex flex-col items-start border-t border-rule pt-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p
                    className="font-signature text-[2rem] leading-none text-navy select-none sm:text-[2.25rem]"
                    aria-hidden="true"
                  >
                    {principalMessageData.name}
                  </p>
                  <p className="mt-2 font-serif text-base font-semibold text-navy">
                    {principalMessageData.name}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {principalMessageData.designation}
                  </p>
                </div>

                <p className="mt-4 text-xs font-medium tracking-wider text-sky-dark uppercase sm:mt-0">
                  Established 2017 · Karachi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
