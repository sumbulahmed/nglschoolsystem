import { socialLinks } from '../../data/siteData';

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.5h2.55l.38-2.95H13.5V8.67c0-.85.24-1.44 1.46-1.44h1.56V4.59c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.91v2.17H7.89v2.95h2.55V21h3.06Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const iconComponents = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

/**
 * Consistent, accessible official social media links for NGL School System.
 * Supports `dark` (footer on dark navy) and `light` (Contact Us on white).
 */
export default function SocialLinks({ variant = 'light', showLabels = false }) {
  const isDark = variant === 'dark';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {socialLinks.map((item) => {
        const Icon = iconComponents[item.id];
        if (!Icon) return null;

        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.name}
            className={`inline-flex items-center justify-center gap-2 rounded-sm border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${
              showLabels ? 'px-3.5 py-2 text-sm font-medium' : 'h-9 w-9'
            } ${
              isDark
                ? 'border-white/20 bg-white/5 text-slate-200 hover:border-gold hover:text-gold'
                : 'border-rule bg-surface text-navy hover:border-navy hover:bg-white hover:text-sky-dark'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {showLabels && <span>{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
