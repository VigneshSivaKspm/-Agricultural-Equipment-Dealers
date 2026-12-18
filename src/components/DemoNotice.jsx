import { Info } from 'lucide-react';

export default function DemoNotice({
  text,
  variant = 'light',
  className = ''
}) {
  const styles =
    variant === 'dark'
      ? 'bg-forest-green/70 border-warm-ivory/20 text-warm-ivory/85'
      : 'bg-soft-sage/80 border-machinery-border text-industrial-charcoal';

  return (
    <div
      className={`inline-flex items-start sm:items-center gap-2.5 px-3.5 py-2 rounded-[4px] border text-[13px] leading-snug ${styles} ${className}`}
      role="note"
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 sm:mt-0 ${
          variant === 'dark' ? 'text-harvest-gold' : 'text-machinery-green'
        }`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </div>
  );
}
