import { MapPin, Phone, Mail, User, Share2, ExternalLink } from 'lucide-react';
import { siteConfig, contactDetails, admissionsContent } from '../data/siteData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import SocialLinks from '../components/common/SocialLinks';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        lead={`Get in touch with ${siteConfig.schoolName} in ${siteConfig.area} for general or admission inquiries.`}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact Directory */}
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="School Office"
                title="Direct Contact Information"
                description={admissionsContent.message}
              />

              <dl className="mt-8 divide-y divide-rule border-y border-rule">
                <div className="flex items-start gap-4 py-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      Campus Address
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-navy sm:text-[15px]">
                      {contactDetails.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      Phone Number
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-navy sm:text-[15px]">
                      <a
                        href={contactDetails.phoneHref}
                        className="transition-colors hover:text-sky hover:underline"
                      >
                        {contactDetails.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      Email Addresses
                    </dt>
                    <dd className="mt-1.5 space-y-1.5 text-sm font-medium text-navy sm:text-[15px]">
                      {contactDetails.emails.map((item) => (
                        <a
                          key={item.address}
                          href={item.href}
                          className="block break-all transition-colors hover:text-sky hover:underline"
                        >
                          {item.address}
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <User
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      Principal
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-navy sm:text-[15px]">
                      {siteConfig.principal}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Share2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      Official Social Media
                    </dt>
                    <dd className="mt-2">
                      <SocialLinks variant="light" showLabels />
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={contactDetails.phoneHref} variant="navy" size="md">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call School Office
                </Button>
                <Button href={contactDetails.emailHref} variant="outlineNavy" size="md">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Email
                </Button>
              </div>
            </div>

            {/* Campus Map & Admissions Inquiry Box */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-rule bg-surface">
                <iframe
                  title="NGL School System location on Google Maps"
                  src={contactDetails.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full border-0"
                />
                <div className="flex flex-col items-start justify-between gap-3 border-t border-rule bg-white px-5 py-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-serif text-sm font-semibold text-navy">
                      {siteConfig.schoolName}
                    </p>
                    <p className="text-xs text-ink-muted">{contactDetails.address}</p>
                  </div>
                  <a
                    href={contactDetails.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-sky-dark transition-colors hover:text-navy"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="mt-6 border border-rule border-l-2 border-l-gold bg-surface p-6">
                <h3 className="font-serif text-lg font-semibold text-navy">
                  {admissionsContent.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {admissionsContent.message}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
