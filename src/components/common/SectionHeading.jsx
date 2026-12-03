export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  headingId,
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-3 flex items-center gap-3 ${isCentered ? 'justify-center' : ''}`}
        >
          <span
            className="h-[2px] w-7 shrink-0 bg-gold"
            aria-hidden="true"
          />
          <span
            className={`text-xs font-semibold tracking-[0.14em] uppercase ${
              isDark ? 'text-gold' : 'text-sky-dark'
            }`}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        id={headingId}
        className={`font-serif text-2xl font-semibold leading-snug sm:text-[1.875rem] ${
          isDark ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-[15px] leading-relaxed sm:text-base ${
            isDark ? 'text-slate-200' : 'text-ink-muted'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
