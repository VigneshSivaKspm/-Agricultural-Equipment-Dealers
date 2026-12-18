import { ArrowRight } from 'lucide-react';

export default function ImplementCard({ item, highlighted = false, onInspect }) {
  return (
    <article
      className={`group rounded-[8px] border overflow-hidden transition-all duration-200 flex flex-col justify-between ${
        highlighted
          ? 'bg-pure-white border-harvest-gold ring-2 ring-harvest-gold/40 shadow-md'
          : 'bg-pure-white border-machinery-border hover:border-machinery-green hover:shadow-sm'
      }`}
    >
      <div>
        <div
          className={`relative overflow-hidden bg-soft-sage/45 border-b border-machinery-border ${
            item.featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            width={640}
            height={440}
            className="w-full h-full object-cover machinery-image-zoom"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-[4px] bg-deep-forest/90 text-harvest-gold text-[12px] font-bold tracking-wide">
            {item.spec}
          </span>
        </div>

        <div className="p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-dark-gold">
            {item.application}
          </p>
          <h3 className="font-display-heading font-bold uppercase text-[24px] sm:text-[26px] text-industrial-charcoal mt-1 leading-tight">
            {item.name}
          </h3>
          <p className="text-[13px] text-muted-stone mt-2 leading-relaxed">
            {item.compatibility}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <button
          type="button"
          onClick={() => onInspect(item)}
          className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2 rounded-[5px] border border-machinery-border bg-warm-ivory hover:bg-forest-green hover:text-warm-ivory hover:border-forest-green text-forest-green text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold"
        >
          <span>View Equipment Details</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
