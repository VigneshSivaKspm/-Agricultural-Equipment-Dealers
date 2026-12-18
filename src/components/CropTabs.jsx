import { CheckCircle2, Info } from 'lucide-react';
import Button from './Button';

export default function CropTabs({ crops, activeId, onSelect }) {
  const activeCrop = crops.find((c) => c.id === activeId) || crops[0];

  return (
    <div className="mt-10">
      <div
        role="tablist"
        aria-label="Crop categories"
        className="flex flex-wrap gap-2.5 border-b border-machinery-border pb-4"
      >
        {crops.map((crop) => {
          const isActive = crop.id === activeCrop.id;
          return (
            <button
              key={crop.id}
              type="button"
              role="tab"
              id={`tab-${crop.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${crop.id}`}
              onClick={() => onSelect(crop.id)}
              className={`min-h-[44px] px-4 sm:px-5 py-2.5 rounded-[5px] text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-gold ${
                isActive
                  ? 'bg-forest-green text-warm-ivory shadow-sm'
                  : 'bg-pure-white text-industrial-charcoal border border-machinery-border hover:border-machinery-green'
              }`}
            >
              {crop.shortName}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeCrop.id}`}
        aria-labelledby={`tab-${activeCrop.id}`}
        className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        <div className="lg:col-span-7 relative rounded-[10px] overflow-hidden min-h-[300px] sm:min-h-[400px] border border-machinery-border shadow-sm">
          <img
            src={activeCrop.image}
            alt={activeCrop.alt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/85 via-deep-forest/20 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 text-warm-ivory">
            <span className="inline-block px-2.5 py-1 rounded-[4px] bg-harvest-gold text-deep-forest text-[11px] font-bold uppercase tracking-[0.12em]">
              Crop-Specific Focus
            </span>
            <h3 className="font-display-heading font-bold uppercase text-[32px] sm:text-[40px] leading-none mt-2">
              {activeCrop.name}
            </h3>
          </div>
        </div>

        <div className="lg:col-span-5 bg-pure-white border border-machinery-border rounded-[10px] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-dark-gold">
              Relevant Machinery Categories
            </p>
            <p className="mt-3 text-[15px] sm:text-[16px] text-muted-stone leading-relaxed">
              {activeCrop.description}
            </p>

            <ul className="mt-6 space-y-3" aria-label="Illustrative equipment categories">
              {activeCrop.categories.map((cat) => (
                <li
                  key={cat}
                  className="flex items-center gap-3 p-3 rounded-[6px] bg-warm-ivory border border-machinery-border/80 text-[14px] font-semibold text-industrial-charcoal"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-machinery-green shrink-0"
                    aria-hidden="true"
                  />
                  <span>{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-machinery-border space-y-4">
            <p className="flex items-start gap-2 text-[12px] text-muted-stone leading-snug">
              <Info className="w-4 h-4 text-machinery-green shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Illustrative crop-machinery pairing only. Actual selection depends on soil type, crop spacing, water regime and manufacturer ratings.
              </span>
            </p>
            <Button href="#machinery" variant="forest" className="w-full">
              Browse Tractor &amp; Implement Range
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
