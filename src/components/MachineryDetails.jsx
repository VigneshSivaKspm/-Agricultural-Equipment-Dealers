import { useEffect, useRef } from 'react';
import { Info, X } from 'lucide-react';
import Button from './Button';

export default function MachineryDetails({ item, type = 'tractor', onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';

    const t = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  const isTractor = type === 'tractor';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-forest/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="machinery-detail-title"
      onClick={onClose}
    >
      <div
        className="bg-pure-white border border-machinery-border rounded-[10px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 bg-deep-forest text-warm-ivory border-b border-warm-ivory/15">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-harvest-gold">
              {isTractor ? `${item.category} • Illustrative Concept` : 'Agricultural Implement • Illustrative Concept'}
            </span>
            <h3
              id="machinery-detail-title"
              className="font-display-heading font-bold uppercase text-[30px] sm:text-[36px] leading-none mt-1"
            >
              {item.name}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[5px] border border-warm-ivory/25 text-warm-ivory hover:border-harvest-gold hover:text-harvest-gold transition-colors"
            aria-label="Close specification panel"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-soft-sage/50 border border-machinery-border">
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="text-[15px] text-industrial-charcoal leading-relaxed">
            {isTractor ? item.description : item.details}
          </p>

          {isTractor ? (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-warm-ivory p-4 rounded-[6px] border border-machinery-border text-[14px]">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Engine Power
                </dt>
                <dd className="font-semibold text-industrial-charcoal">{item.hp}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Drive Configuration
                </dt>
                <dd className="font-semibold text-industrial-charcoal">{item.drive}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Engine Configuration
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.specs.engineConfiguration}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Transmission
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.specs.transmission}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Steering
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.specs.steering}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  PTO Speed
                </dt>
                <dd className="font-semibold text-industrial-charcoal">{item.specs.pto}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Hydraulic Lift
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.specs.hydraulicLift}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Fuel Tank
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.specs.fuelTank}
                </dd>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-machinery-border">
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Illustrative Price
                </dt>
                <dd className="font-display-heading font-bold text-[26px] text-forest-green">
                  {item.price}
                </dd>
              </div>
            </dl>
          ) : (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-warm-ivory p-4 rounded-[6px] border border-machinery-border text-[14px]">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Illustrative Specification
                </dt>
                <dd className="font-semibold text-industrial-charcoal">{item.spec}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Primary Application
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.application}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] uppercase tracking-wider text-muted-stone font-semibold">
                  Tractor Compatibility Guidance
                </dt>
                <dd className="font-semibold text-industrial-charcoal">
                  {item.compatibility}
                </dd>
              </div>
            </dl>
          )}

          <div className="flex items-start gap-2.5 p-3.5 rounded-[5px] bg-soft-sage/75 border border-machinery-border text-[13px] text-industrial-charcoal">
            <Info className="w-4 h-4 text-machinery-green shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              All specifications, prices and compatibility notes are fictional demonstration values. Actual selection requires checking tractor PTO power, hitch category, hydraulic lift capacity and manufacturer recommendations.
            </span>
          </div>

          <div className="flex flex-wrap justify-end gap-3 pt-1">
            <Button
              href="#contact"
              onClick={onClose}
              variant="primary"
              className="min-h-[44px]"
            >
              View Demonstration Enquiry
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
