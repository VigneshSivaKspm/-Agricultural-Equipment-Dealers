import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  icon = true,
  className = '',
  ariaLabel,
  ...rest
}) {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-[5px] font-semibold text-[15px] tracking-[0.01em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold focus-visible:ring-offset-2';

  const variantStyles = {
    primary:
      'bg-harvest-gold text-deep-forest hover:bg-[#dfb94e] active:bg-[#d19d2b] shadow-sm',
    secondaryLight:
      'bg-transparent border border-forest-green text-forest-green hover:bg-forest-green hover:text-warm-ivory',
    secondaryDark:
      'bg-transparent border border-warm-ivory/60 text-warm-ivory hover:bg-warm-ivory/10 hover:border-harvest-gold',
    forest:
      'bg-forest-green text-warm-ivory hover:bg-machinery-green'
  };

  const classes = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      {...rest}
    >
      {content}
    </button>
  );
}
