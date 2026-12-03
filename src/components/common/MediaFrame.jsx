import { Image } from 'lucide-react';

/**
 * Displays verified NGL School System photography when `src` is provided.
 * When `src` is null, renders an understated architectural placeholder frame
 * so stock or synthetic photos are never presented as actual school images.
 */
export default function MediaFrame({
  src,
  alt,
  label,
  note,
  aspect = 'aspect-[4/3]',
  theme = 'light',
  className = '',
}) {
  if (src) {
    return (
      <figure className={`overflow-hidden border border-rule bg-surface ${className}`}>
        <img
          src={src}
          alt={alt || label || 'NGL School System photograph'}
          loading="lazy"
          className={`${aspect} w-full object-cover`}
        />
        {label && (
          <figcaption className="border-t border-rule bg-white px-4 py-2.5 text-xs text-ink-muted">
            {label}
          </figcaption>
        )}
      </figure>
    );
  }

  const isDark = theme === 'dark';

  return (
    <div
      role="img"
      aria-label={alt || label || 'Replaceable photograph placeholder'}
      className={`relative flex ${aspect} w-full flex-col items-center justify-center border p-6 text-center ${
        isDark
          ? 'border-white/20 bg-navy-dark text-slate-200'
          : 'border-rule bg-surface text-ink-muted'
      } ${className}`}
    >
      {/* Subtle architectural corner marks */}
      <span
        className={`absolute left-3 top-3 h-3 w-3 border-l border-t ${
          isDark ? 'border-gold/60' : 'border-navy/25'
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute right-3 top-3 h-3 w-3 border-r border-t ${
          isDark ? 'border-gold/60' : 'border-navy/25'
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-3 left-3 h-3 w-3 border-b border-l ${
          isDark ? 'border-gold/60' : 'border-navy/25'
        }`}
        aria-hidden="true"
      />
      <span
        className={`absolute bottom-3 right-3 h-3 w-3 border-b border-r ${
          isDark ? 'border-gold/60' : 'border-navy/25'
        }`}
        aria-hidden="true"
      />

      <Image
        className={`h-6 w-6 stroke-[1.5] ${isDark ? 'text-gold/80' : 'text-navy/40'}`}
        aria-hidden="true"
      />
      {label && (
        <p
          className={`mt-3 font-serif text-sm font-medium ${
            isDark ? 'text-white' : 'text-navy'
          }`}
        >
          {label}
        </p>
      )}
      {note && (
        <p
          className={`mt-1 max-w-xs text-xs leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-ink-muted'
          }`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
