import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { navigationLinks, siteConfig, contactDetails } from '../../data/siteData';
import SchoolLogo from '../common/SchoolLogo';
import Button from '../common/Button';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-white">
      {/* Institutional Top Utility Bar */}
      <div className="hidden bg-navy-dark text-xs text-slate-300 sm:block">
        <div className="section-container flex h-9 items-center justify-between gap-4">
          <span>
            {siteConfig.area} · Established {siteConfig.established} · {siteConfig.educationLevel}
          </span>
          <div className="flex items-center gap-5">
            <a
              href={contactDetails.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{contactDetails.phoneDisplay}</span>
            </a>
            <a
              href={contactDetails.emailHref}
              className="hidden items-center gap-1.5 text-slate-200 transition-colors hover:text-gold md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{contactDetails.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className="section-container flex h-[68px] items-center justify-between gap-4 lg:h-[76px]"
        aria-label="Main navigation"
      >
        <SchoolLogo variant="dark" />

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {navigationLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-2.5 py-2 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-navy after:absolute after:bottom-0 after:left-2.5 after:right-2.5 after:h-[2px] after:bg-gold'
                      : 'text-ink-muted hover:text-navy'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Contact CTA */}
        <div className="hidden lg:block">
          <Button to="/contact" variant="navy" size="sm">
            Contact Us
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-rule text-navy transition-colors hover:bg-surface lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-rule bg-white px-5 pb-6 pt-3 shadow-md lg:hidden"
        >
          <ul className="divide-y divide-slate-100">
            {navigationLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block py-3 text-[15px] font-medium transition-colors ${
                      isActive ? 'font-semibold text-navy' : 'text-ink-muted hover:text-navy'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-2">
            <Button to="/contact" variant="navy" size="md" className="w-full">
              Contact Us
            </Button>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-rule pt-4 text-xs text-ink-muted">
            <a
              href={contactDetails.phoneHref}
              className="inline-flex items-center gap-2 font-medium text-navy hover:text-sky"
            >
              <Phone className="h-3.5 w-3.5 text-sky-dark" aria-hidden="true" />
              <span>{contactDetails.phoneDisplay}</span>
            </a>
            <a
              href={contactDetails.emailHref}
              className="inline-flex items-center gap-2 font-medium text-navy hover:text-sky"
            >
              <Mail className="h-3.5 w-3.5 text-sky-dark" aria-hidden="true" />
              <span>{contactDetails.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
