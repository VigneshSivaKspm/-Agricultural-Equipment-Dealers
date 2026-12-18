import { ArrowRight, Gauge, Settings } from 'lucide-react';

export default function MachineryCard({ tractor, onViewSpecs }) {
  return (
    <article className="machinery-card group bg-pure-white border border-machinery-border rounded-[8px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-machinery-green hover:shadow-md">
      <div>
        <div className="relative aspect-[16/10] bg-soft-sage/40 overflow-hidden border-b border-machinery-border">
          <img
            src={tractor.image}
            alt={tractor.alt}
            loading="lazy"
            width={640}
            height={400}
            className="w-full h-full object-cover machinery-image-zoom"
          />
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-[4px] bg-deep-forest/90 text-harvest-gold font-display-heading font-bold uppercase text-[14px] tracking-wider">
              {tractor.hp}
            </span>
            <span className="px-2.5 py-1 rounded-[4px] bg-pure-white/95 text-industrial-charcoal font-semibold text-[12px] border border-machinery-border">
              {tractor.drive}
            </span>
          </div>
          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-deep-forest/80 text-warm-ivory/90 text-[11px] font-medium">
            Demo Concept
          </span>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-dark-gold">
            {tractor.category}
          </p>
          <h3 className="font-display-heading font-bold uppercase text-product-title text-industrial-charcoal mt-1">
            {tractor.name}
          </h3>
          <p className="text-[14px] text-muted-stone mt-2 leading-relaxed">
            {tractor.description}
          </p>

          <div className="mt-4 pt-4 border-t border-machinery-border/80 grid grid-cols-2 gap-3 text-[13px]">
            <div className="flex items-start gap-2">
              <Gauge className="w-4 h-4 text-machinery-green shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-muted-stone">
                  Lift Capacity
                </span>
                <span className="font-semibold text-industrial-charcoal">
                  {tractor.specs.hydraulicLift}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Settings className="w-4 h-4 text-machinery-green shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-muted-stone">
                  Transmission
                </span>
                <span className="font-semibold text-industrial-charcoal">
                  {tractor.specs.transmission}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-machinery-border/70 bg-warm-ivory/50 flex items-center justify-between gap-4">
        <div>
          <span className="block text-[11px] uppercase tracking-[0.08em] text-muted-stone font-medium">
            Illustrative Price
          </span>
          <span className="font-display-heading font-bold text-[24px] text-forest-green leading-none">
            {tractor.price}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewSpecs(tractor)}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[5px] bg-forest-green text-warm-ivory hover:bg-machinery-green text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold"
        >
          <span>View Specifications</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
