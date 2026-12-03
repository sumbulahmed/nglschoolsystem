import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { siteConfig, contactDetails, admissionsContent } from '../data/siteData';
import PageHeader from '../components/common/PageHeader';
import SectionHeading from '../components/common/SectionHeading';
import MediaFrame from '../components/common/MediaFrame';

const contactRows = [
  { icon: MapPin, label: 'Location', value: contactDetails.city },
  { icon: MapPin, label: 'Campus Address', value: contactDetails.address },
  { icon: Phone, label: 'Telephone', value: contactDetails.phone },
  { icon: Mail, label: 'Email', value: contactDetails.email },
  { icon: Clock, label: 'Office Hours', value: contactDetails.officeHours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        lead={`Get in touch with ${siteConfig.schoolName} in ${siteConfig.location} for general or admission inquiries.`}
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
                {contactRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="flex items-start gap-4 py-4">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-sky-dark"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">
                          {row.label}
                        </dt>
                        <dd className="mt-1 text-sm font-medium text-navy sm:text-[15px]">
                          {row.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>

              <p className="mt-6 text-xs leading-relaxed text-ink-muted">
                Official campus address, telephone number, email, and visiting hours can be
                updated centrally in{' '}
                <code className="bg-surface px-1.5 py-0.5 text-navy">src/data/siteData.js</code>.
              </p>
            </div>

            {/* Campus Location Placeholder */}
            <div className="lg:col-span-6">
              <MediaFrame
                src={null}
                alt="Campus location map placeholder for NGL School System, Karachi"
                label="Campus Location — Karachi, Pakistan"
                note="Replaceable with an embedded map or campus directions photograph once the official address is added."
                aspect="aspect-[4/3]"
              />

              <div className="mt-6 border border-rule bg-surface p-6">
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
