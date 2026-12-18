export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = ''
}) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[12px] md:text-[13px] font-bold uppercase tracking-[0.14em] mb-3 ${
            isDark ? 'text-harvest-gold' : 'text-dark-gold'
          }`}
        >
          <span
            className={`w-6 h-[2px] ${
              isDark ? 'bg-harvest-gold' : 'bg-earth-brown'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-display-heading font-bold uppercase text-section-title ${
          isDark ? 'text-warm-ivory' : 'text-industrial-charcoal'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[16px] md:text-[17px] leading-relaxed ${
            isDark ? 'text-warm-ivory/80' : 'text-muted-stone'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
