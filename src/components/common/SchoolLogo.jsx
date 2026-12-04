import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteData';
import { siteAssets } from '../../assets';

/**
 * Official institutional logo & wordmark for NGL School System.
 * Renders the verified school logo from `assets/images/logo.jpg` while
 * preserving its original aspect ratio and ensuring crisp contrast on both
 * light (navbar) and dark (footer) surfaces.
 */
export default function SchoolLogo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const officialLogo = siteAssets.schoolLogo?.src;

  const boxSizes = {
    md: 'h-11 w-11 sm:h-12 sm:w-12',
    lg: 'h-14 w-14 sm:h-16 sm:w-16',
  };

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky"
      aria-label={`${siteConfig.schoolName} — Home`}
    >
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-sm ${boxSizes[size] || boxSizes.md} ${
          isLight
            ? 'bg-white p-1 shadow-xs ring-1 ring-white/20'
            : 'bg-white p-0.5'
        }`}
      >
        <img
          src={officialLogo}
          alt={siteAssets.schoolLogo.alt}
          width="48"
          height="48"
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex flex-col leading-tight">
        <span
          className={`font-serif text-[17px] font-semibold tracking-tight sm:text-lg ${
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
