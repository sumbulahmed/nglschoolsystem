import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteData';
import { siteAssets } from '../../assets';

/**
 * Institutional wordmark for NGL School System.
 * Automatically displays `siteAssets.schoolLogo.src` once an official logo file
 * is placed in `src/assets/images/` and registered in `src/assets/index.js`.
 */
export default function SchoolLogo({ variant = 'dark' }) {
  const isLight = variant === 'light';
  const officialLogo = siteAssets.schoolLogo?.src;

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
      aria-label={`${siteConfig.schoolName} — Home`}
    >
      {officialLogo ? (
        <img
          src={officialLogo}
          alt={siteAssets.schoolLogo.alt}
          className="h-10 w-auto object-contain"
        />
      ) : (
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border-b-2 font-serif text-sm font-bold tracking-wider ${
            isLight
              ? 'border-gold bg-white text-navy'
              : 'border-gold bg-navy text-white'
          }`}
          aria-hidden="true"
        >
          {siteConfig.shortMark}
        </span>
      )}

      <span className="flex flex-col leading-tight">
        <span
          className={`font-serif text-lg font-semibold tracking-tight ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          {siteConfig.schoolName}
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide ${
            isLight ? 'text-slate-300' : 'text-ink-muted'
          }`}
        >
          Karachi · Est. {siteConfig.established}
        </span>
      </span>
    </Link>
  );
}
