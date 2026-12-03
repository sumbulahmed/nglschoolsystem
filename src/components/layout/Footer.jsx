import { Link } from 'react-router-dom';
import {
  siteConfig,
  navigationLinks,
  contactDetails,
} from '../../data/siteData';
import SchoolLogo from '../common/SchoolLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-gold bg-navy-dark text-slate-300" aria-label="Site footer">
      <div className="section-container py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Institutional Identity */}
          <div className="lg:col-span-4">
            <SchoolLogo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Established in {siteConfig.established} in {siteConfig.location}, offering{' '}
              {siteConfig.medium}-medium education from {siteConfig.educationLevel}, affiliated
              with the {siteConfig.board}.
            </p>
          </div>

          {/* Pages */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              Pages
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {navigationLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Summary */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              Academics
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>Montessori (Playgroup – Advance)</li>
              <li>Primary & Middle</li>
              <li>Secondary (Matric — BSEK)</li>
              <li>Science & Computer Science</li>
              <li>Qanoon-e-Shariyat Classes</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-gold uppercase">
              Contact
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-400">Location</dt>
                <dd className="mt-0.5 text-slate-200">{contactDetails.city}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Address</dt>
                <dd className="mt-0.5 text-slate-300">{contactDetails.address}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Telephone</dt>
                <dd className="mt-0.5 text-slate-300">{contactDetails.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Email</dt>
                <dd className="mt-0.5 text-slate-300">{contactDetails.email}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Row */}
      <div className="border-t border-white/10">
        <div className="section-container flex flex-col items-start justify-between gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.schoolName}. All rights reserved.
          </p>
          <p>
            {siteConfig.location} · Established {siteConfig.established}
          </p>
        </div>
      </div>
    </footer>
  );
}
