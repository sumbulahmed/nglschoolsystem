import { Link } from 'react-router-dom';

export default function Button({
  children,
  to,
  href,
  variant = 'navy',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky';

  const variants = {
    gold: 'bg-gold text-navy-dark hover:bg-gold-dark',
    navy: 'bg-navy text-white hover:bg-navy-dark',
    sky: 'bg-sky text-white hover:bg-sky-dark',
    outlineLight:
      'border border-white/50 text-white hover:border-white hover:bg-white/10',
    outlineNavy:
      'border border-navy/30 bg-white text-navy hover:border-navy hover:bg-surface',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-[15px]',
  };

  const classes = `${baseStyles} ${variants[variant] || variants.navy} ${sizes[size] || sizes.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
