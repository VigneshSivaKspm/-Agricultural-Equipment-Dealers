import { Clock, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function UtilityBar() {
  const { contactPlaceholders } = BRAND_CONFIG;

  return (
    <div className="bg-deep-forest text-warm-ivory border-b border-warm-ivory/10 text-[12px] sm:text-[13px]">
      <div className="section-container py-2 flex items-center justify-between gap-4">
        <p className="font-medium tracking-[0.03em] text-warm-ivory/90 truncate w-full text-center lg:w-auto lg:text-left">
          Agricultural Machinery &bull; Implements &bull; Spare Parts &bull; Service
        </p>

        <div className="hidden lg:flex items-center gap-6 shrink-0 text-warm-ivory/80">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-harvest-gold" aria-hidden="true" />
            <span>{contactPlaceholders.hoursWeekday} (Demo)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-harvest-gold" aria-hidden="true" />
            <span>{contactPlaceholders.phone} (Demo)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-harvest-gold" aria-hidden="true" />
            <span>{contactPlaceholders.regionShort}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
