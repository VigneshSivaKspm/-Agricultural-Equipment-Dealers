import { Cog, ShieldCheck } from 'lucide-react';
import fittingsImg from '../assets/spare-parts/hydraulic-fittings.jpg';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { SPARE_PARTS } from '../data/spareParts';

export default function SpareParts() {
  const leftParts = SPARE_PARTS.slice(0, 5);
  const rightParts = SPARE_PARTS.slice(5, 10);

  return (
    <section
      id="spare-parts"
      className="section-padding bg-pure-white border-b border-machinery-border"
    >
      <div className="section-container">
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <SectionHeading
            eyebrow="Spare Parts & Accessories"
            title="Keep Every Machine Ready for the Next Season."
            description="Explore replacement part categories and maintenance accessories designed around agricultural machinery ownership. Actual component selection must be based on equipment model, part number and manufacturer compatibility."
          />
          <Button href="#contact" variant="primary" className="shrink-0 self-start lg:self-end">
            Explore Spare Parts
          </Button>
        </div>

        {/* Exploded-View-Inspired Central Technical Composition */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left 5 Categories */}
          <div data-aos="fade-up" className="lg:col-span-4 space-y-3.5">
            {leftParts.map((part) => (
              <div
                key={part.id}
                className="p-4 rounded-[6px] bg-warm-ivory border border-machinery-border hover:border-machinery-green transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display-heading font-bold uppercase text-[21px] text-forest-green">
                    {part.category}
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-soft-sage text-forest-green">
                    {part.group}
                  </span>
                </div>
                <p className="text-[13px] font-semibold text-industrial-charcoal mt-1">
                  {part.products}
                </p>
                <p className="text-[12px] text-muted-stone mt-1 leading-snug">
                  {part.note}
                </p>
              </div>
            ))}
          </div>

          {/* Central Exploded-View Schematic + Component Photo */}
          <div
            data-aos="zoom-in"
            className="lg:col-span-4 bg-deep-forest text-warm-ivory rounded-[10px] p-6 border border-forest-green flex flex-col items-center text-center shadow-lg"
          >
            <div className="w-full flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-harvest-gold font-bold pb-3 border-b border-warm-ivory/15">
              <span>Component Architecture</span>
              <span>Illustrative</span>
            </div>

            {/* Non-operational exploded schematic SVG */}
            <svg
              viewBox="0 0 280 150"
              className="w-full max-w-[260px] h-auto my-4 text-harvest-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="24" y="45" width="52" height="60" rx="4" strokeOpacity="0.9" />
              <circle cx="50" cy="75" r="16" />
              <line x1="84" y1="75" x2="110" y2="75" strokeDasharray="4 3" />
              <circle cx="140" cy="75" r="26" />
              <circle cx="140" cy="75" r="10" stroke="#F8F5EC" />
              <line x1="172" y1="75" x2="198" y2="75" strokeDasharray="4 3" />
              <rect x="204" y="52" width="52" height="46" rx="4" stroke="#F8F5EC" />
              <path d="M214 66 H246 M214 75 H246 M214 84 H238" strokeOpacity="0.7" />
            </svg>

            <div className="w-full aspect-[16/10] rounded-[6px] overflow-hidden border border-warm-ivory/20">
              <img
                src={fittingsImg}
                alt="Illustrative hydraulic fittings and spare component storage rack"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-warm-ivory/15 w-full text-left flex items-start gap-2.5 text-[12px] text-warm-ivory/80">
              <ShieldCheck
                className="w-4 h-4 text-harvest-gold shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Always verify part numbers against manufacturer manuals. Keep PTO driveline shields and safety guards fitted at all times.
              </span>
            </div>
          </div>

          {/* Right 5 Categories */}
          <div data-aos="fade-up" className="lg:col-span-4 space-y-3.5">
            {rightParts.map((part) => (
              <div
                key={part.id}
                className="p-4 rounded-[6px] bg-warm-ivory border border-machinery-border hover:border-machinery-green transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display-heading font-bold uppercase text-[21px] text-forest-green">
                    {part.category}
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-soft-sage text-forest-green">
                    {part.group}
                  </span>
                </div>
                <p className="text-[13px] font-semibold text-industrial-charcoal mt-1">
                  {part.products}
                </p>
                <p className="text-[12px] text-muted-stone mt-1 leading-snug">
                  {part.note}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 flex items-center gap-2 text-[13px] text-muted-stone">
          <Cog className="w-4 h-4 text-machinery-green shrink-0" aria-hidden="true" />
          <span>
            Spare part categories are illustrative demonstration groupings. No real-time stock or ordering system is active.
          </span>
        </p>
      </div>
    </section>
  );
}
